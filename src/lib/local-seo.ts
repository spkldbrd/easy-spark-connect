import { SITE } from "@/lib/seo";

export type Faq = { q: string; a: string; to?: "/microsoft-365" | "/cybersecurity" | "/managed-backup" | "/managed-it-services" | "/business-voip" | "/ai-solutions" | "/website-design" | "/network-cabling" | "/hardware-procurement"; linkLabel?: string };

export type AreaInput = string | Record<string, unknown> | (string | Record<string, unknown>)[];

/** City names become City entities; objects pass through (e.g. AdministrativeArea, Country). */
export function areaServedJsonLd(area?: AreaInput) {
  if (!area || (Array.isArray(area) && area.length === 0)) return { "@type": "AdministrativeArea", name: "San Luis Obispo County" };
  const one = (a: string | Record<string, unknown>) => (typeof a === "string" ? { "@type": "City", name: a } : a);
  return Array.isArray(area) ? (area as (string | Record<string, unknown>)[]).map(one) : one(area);
}

export function businessJsonLd(city?: AreaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE.url}/#business`,
    name: "Digital Solution",
    legalName: "Central Coast Digital Solution, LLC",
    url: SITE.url,
    telephone: "+1-805-466-4722",
    email: "hello@digitalsolution.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "7700 Santa Ynez Ave",
      addressLocality: "Atascadero",
      addressRegion: "CA",
      postalCode: "93422",
      addressCountry: "US",
    },
    areaServed: areaServedJsonLd(city),
  };
}

export function serviceJsonLd(name: string, path: string, description: string, city?: AreaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    url: `${SITE.url}${path}`,
    description,
    provider: businessJsonLd(city),
    areaServed: areaServedJsonLd(city),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}