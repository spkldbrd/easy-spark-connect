import { SITE } from "@/lib/seo";

export type Faq = { q: string; a: string; to?: "/microsoft-365" | "/cybersecurity"; linkLabel?: string };

export function businessJsonLd(city?: string) {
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
    areaServed: city
      ? { "@type": "City", name: city }
      : { "@type": "AdministrativeArea", name: "San Luis Obispo County" },
  };
}

export function serviceJsonLd(name: string, path: string, description: string, city?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    url: `${SITE.url}${path}`,
    description,
    provider: businessJsonLd(city),
    areaServed: city
      ? { "@type": "City", name: city }
      : { "@type": "AdministrativeArea", name: "San Luis Obispo County" },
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