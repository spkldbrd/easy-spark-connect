declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Keep editor and iframe interactions out of the site's Google Analytics. */
export function isEditorContext() {
  if (typeof window === "undefined") return true;
  if (window.location.hostname.startsWith("id-preview")) return true;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function trackEvent(name: string, properties: Record<string, string>) {
  if (isEditorContext()) return;
  window.gtag?.("event", name, properties);
}

export function trackLead(formName: "contact" | "pricing_lead") {
  trackEvent("generate_lead", { form_name: formName });
}

/** One delegated listener covers shared navigation and dynamically opened dialogs. */
export function installClickTracking() {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const control = event.target.closest<HTMLElement>("a, button, [data-cta-label]");
    if (!control) return;
    const href = control.getAttribute("href") ?? "";
    const label = control.getAttribute("data-cta-label") ?? control.textContent?.trim().replace(/\s+/g, " ").replace(/\s*[→↗]+$/, "").trim() ?? "";
    if (/^tel:/i.test(href)) {
      trackEvent("phone_click", { link_url: href, link_text: label });
    } else if (/^mailto:/i.test(href)) {
      trackEvent("email_click", { link_url: href, link_text: label });
    } else if (control.hasAttribute("data-cta-label") || /^(get a quote|talk to us|talk to us about this|start a conversation|get in touch|schedule a discovery call|let['’]s talk|contact us)$/i.test(label)) {
      trackEvent("cta_click", { cta_label: label, cta_location: window.location.pathname });
    }
  };
  // Router links prevent the browser's default navigation; capture their
  // interaction before React handles it and changes the route.
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}