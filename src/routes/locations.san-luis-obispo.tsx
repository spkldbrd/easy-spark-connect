import { createFileRoute } from "@tanstack/react-router";
import { CityPage, type CityPageData } from "@/components/site/CityPage";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/local-seo";

const city: CityPageData = {
  name: "San Luis Obispo",
  region: "Central Coast · SLO",
  proximity: "30 minutes south · on-site weekly",
  tagline: "Downtown to Cal Poly.",
  responseCopy: "San Luis Obispo receives same-day on-site support for urgent needs and weekly scheduled visits for routine work. Within-the-hour on-site response is our North County claim, not our SLO promise.",
  intro: (
    <>
      <p>
        SLO is a town built on professional services, healthcare, education,
        and tourism — and every one of those industries lives or dies by its
        IT. We've spent years delivering managed IT services to downtown SLO businesses, Higuera
        Street retail, the offices clustered around Cal Poly, and businesses
        around the airport.
      </p>
      <p>
        Our team makes the trip down 101 weekly for routine site visits, and
        same-day for anything urgent. You get a North County team's attention
        with a Central Coast presence.
      </p>
      <p>
        Downtown law and accounting firms need dependable access to client files;
        hospitality teams need business and guest networks kept separate. Offices
        in the airport business park and Marigold Center often need coordination
        across internet, phones, and application vendors. Around Foothill and
        Cal Poly, we plan account and device changes around staff turnover and
        the academic calendar rather than assume every office has the same rhythm.
      </p>
    </>
  ),
  highlights: [
    {
      label: "Downtown specialists",
      desc: "Old buildings, tricky electrical, mixed-use neighbors — we know how to make modern business networks work in historic SLO storefronts.",
    },
    {
      label: "Healthcare & professional",
      desc: "Access controls, recoverable records, and documented technical safeguards for medical practices, plus secure document handling for law and accounting offices. We support compliance work without claiming a network alone makes a practice compliant.",
    },
    {
      label: "Education-aware",
      desc: "We work with businesses tied to the Cal Poly ecosystem — tenants, contractors, vendors, and spinouts — and understand the rhythm of the academic calendar.",
    },
  ],
  industries: [
    {
      title: "Medical & dental",
      desc: "Practices throughout the medical corridor near French Hospital and Sierra Vista — HIPAA, EHR, secure backups, and compliance support.",
    },
    {
      title: "Law & accounting",
      desc: "Downtown firms with sensitive client data, regulated workflows, and zero tolerance for downtime during tax season or trial prep.",
    },
    {
      title: "Hospitality & tourism",
      desc: "Hotels, B&Bs, downtown restaurants, and tour operators that need separated guest WiFi, reliable POS connectivity, and coordination with their payment and software vendors.",
    },
    {
      title: "Tech & creative",
      desc: "Studios, agencies, and small tech firms that need real engineering support without hiring a full-time IT team.",
    },
  ],
  pullQuote:
    "“SLO businesses don't need an out-of-state MSP with a slick portal. They need someone who'll actually walk in the door — and who knows that parking on Higuera is a problem.”",
  neighborhoods: [
    "downtown Higuera",
    "Foothill Boulevard",
    "the airport business park",
    "the Marigold Center",
  ],
  faqs: [
    { q: "How do you handle parking and historic buildings downtown?", a: "We coordinate access and parking with your office before a visit. For older Higuera Street storefronts and mixed-use buildings, we review cabling paths, WiFi coverage, and landlord constraints before proposing equipment changes or disruptive work." },
    { q: "Can you support HIPAA-related needs for SLO medical practices?", a: "We help practices near French Hospital, Sierra Vista, and the wider medical corridor maintain technical safeguards, access controls, backups, and security documentation. The practice and its advisers remain responsible for the broader HIPAA program.", to: "/cybersecurity", linkLabel: "Explore cybersecurity support" },
    { q: "Is SLO on-site response within the hour?", a: "No. Within-the-hour on-site response applies to North County, including Atascadero and Paso Robles. San Luis Obispo receives same-day on-site support for urgent needs, with scheduling and access confirmed with your staff." },
    { q: "What can we handle during a weekly scheduled visit?", a: "Weekly SLO visits can cover agreed maintenance, device setup, WiFi checks, vendor coordination, and changes that need an engineer in the office. We plan a visit agenda around patient appointments, client meetings, or hospitality hours." },
    { q: "Can you manage Microsoft 365 for a law or accounting office?", a: "Yes. We administer accounts, shared mailboxes, file permissions, MFA, and backup arrangements, with staff changes and sensitive client documents in mind. The specific scope and Microsoft licensing are confirmed in your agreement.", to: "/microsoft-365", linkLabel: "See Microsoft 365 management" },
  ],
};

export const Route = createFileRoute("/locations/san-luis-obispo")({
  head: () =>
    buildSeo({
      title: "Managed IT Services in San Luis Obispo, CA",
      description:
        "Managed IT services, cybersecurity, and on-site IT support for San Luis Obispo businesses. Trusted by SLO law firms, medical practices, and hospitality since 2015.",
      path: "/locations/san-luis-obispo",
      image: "https://digitalsolution.com/og-image.jpg",
      jsonLd: [
        { ...businessJsonLd("San Luis Obispo"), hasOfferCatalog: {
          "@type": "OfferCatalog", name: "San Luis Obispo IT services",
          itemListElement: ["Managed IT services", "Cybersecurity", "Microsoft 365 administration"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        } },
        serviceJsonLd("Managed IT, cybersecurity & Microsoft 365 in San Luis Obispo", "/locations/san-luis-obispo", "Local managed IT with same-day on-site support and weekly scheduled visits for San Luis Obispo businesses.", "San Luis Obispo"),
        faqJsonLd(city.faqs ?? []),
      ],
    }),
  component: () => <CityPage city={city} />,
});
