import { afterEach, describe, expect, test } from "bun:test";
import { isEditorContext, trackEvent, trackLead, installClickTracking } from "./analytics.ts";
import { businessJsonLd, serviceJsonLd } from "./local-seo.ts";

const saved = new Map(["window", "document", "Element"].map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
afterEach(() => {
  for (const [name, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete globalThis[name];
  }
});

function browser(hostname = "digitalsolution.com", framed = false) {
  const calls = [];
  const w = { location: { hostname, pathname: "/managed-it-services" }, gtag: (...args) => calls.push(args) };
  w.self = w;
  w.top = framed ? {} : w;
  Object.defineProperty(globalThis, "window", { configurable: true, value: w });
  return calls;
}

describe("GA4 rules", () => {
  test("contact success uses generate_lead and only the contact form name", () => {
    const calls = browser();
    trackLead("contact");
    expect(calls).toEqual([["event", "generate_lead", { form_name: "contact" }]]);
  });
  test("pricing success uses the pricing_lead form name", () => {
    const calls = browser();
    trackLead("pricing_lead");
    expect(calls).toEqual([["event", "generate_lead", { form_name: "pricing_lead" }]]);
  });
  test("editor iframe does not record events", () => {
    const calls = browser("digitalsolution.com", true);
    trackLead("contact");
    expect(isEditorContext()).toBe(true);
    expect(calls).toHaveLength(0);
  });
  test("draft preview host does not record events", () => {
    const calls = browser("id-preview-1--example.lovable.app");
    trackEvent("cta_click", { cta_label: "Get a quote", cta_location: "/" });
    expect(calls).toHaveLength(0);
  });
  test("SSR does not access browser globals", () => {
    delete globalThis.window;
    expect(isEditorContext()).toBe(true);
    expect(() => trackLead("contact")).not.toThrow();
  });
  for (const [href, label, name, properties] of [
    ["tel:+18054664722", "805-466-4722", "phone_click", { link_url: "tel:+18054664722", link_text: "805-466-4722" }],
    ["mailto:hello@digitalsolution.com", "hello@digitalsolution.com", "email_click", { link_url: "mailto:hello@digitalsolution.com", link_text: "hello@digitalsolution.com" }],
    ["/contact", "Get in touch →", "cta_click", { cta_label: "Get in touch", cta_location: "/managed-it-services" }],
  ]) {
    test(`${name} records the requested properties once`, () => {
      const calls = browser();
      let click;
      const control = { getAttribute: (key) => key === "href" ? href : null, hasAttribute: () => false, textContent: label };
      class Target { closest() { return control; } }
      Object.defineProperty(globalThis, "Element", { configurable: true, value: Target });
      Object.defineProperty(globalThis, "document", { configurable: true, value: { addEventListener: (_, fn, capture) => { expect(capture).toBe(true); click = fn; }, removeEventListener: (_, fn, capture) => { expect(capture).toBe(true); if (click === fn) click = null; } } });
      const cleanup = installClickTracking();
      click({ target: new Target(), defaultPrevented: false });
      expect(calls).toEqual([["event", name, properties]]);
      cleanup();
      expect(click).toBeNull();
    });
  }
});

describe("Local business identity", () => {
  test("city service area keeps the actual Atascadero headquarters", () => {
    const business = businessJsonLd("San Luis Obispo");
    expect(business.name).toBe("Digital Solution");
    expect(business.legalName).toBe("Central Coast Digital Solution, LLC");
    expect(business.address).toEqual({ "@type": "PostalAddress", streetAddress: "7700 Santa Ynez Ave", addressLocality: "Atascadero", addressRegion: "CA", postalCode: "93422", addressCountry: "US" });
    expect(business.telephone).toBe("+1-805-466-4722");
    expect(business.email).toBe("hello@digitalsolution.com");
    expect(business.areaServed).toEqual({ "@type": "City", name: "San Luis Obispo" });
  });
  test("new services use self-referencing primary-domain URLs", () => {
    expect(serviceJsonLd("Microsoft 365 managed services", "/microsoft-365", "Tenant management").url).toBe("https://digitalsolution.com/microsoft-365");
  });
});