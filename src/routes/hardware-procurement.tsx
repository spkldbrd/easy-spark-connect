import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetailData } from "@/components/site/ServiceDetailPage";
import { buildSeo } from "@/lib/seo";
import { faqJsonLd, serviceJsonLd } from "@/lib/local-seo";
import image from "@/assets/svc-security.jpg";

const description = "Hardware procurement for SLO County businesses: sourcing computers, servers, and network equipment as part of lifecycle planning, with setup when agreed.";
const areas = [
  { "@type": "AdministrativeArea", name: "San Luis Obispo County" },
  { "@type": "AdministrativeArea", name: "Central Coast of California" },
];
const data: ServiceDetailData = {
  title: "Hardware procurement for SLO County businesses.",
  subtitle: "Computers, servers, and network equipment chosen to fit your plan — not whatever was on sale.",
  image,
  meta: ["Computers & servers", "Network equipment", "Lifecycle planning", "Setup when agreed"],
  introTitle: "Buy hardware once, for the right reasons.",
  intro: [
    "Digital Solution sources business hardware for San Luis Obispo County and Central Coast businesses from our Atascadero headquarters. Purchases follow the hardware lifecycle planning we already do as part of IT strategy, so replacements are expected rather than urgent.",
    "Hardware and any setup are scoped in your agreement; nothing on this page is a quote.",
  ],
  sections: [
    { title: "Business computers", text: "We source workstations and laptops that match how each role works, so new staff and replacements arrive suited to the job." },
    { title: "Servers", text: "Server purchases are planned around the applications, storage, and backup arrangements they need to support." },
    { title: "Network equipment", text: "Firewalls, switches, and wireless equipment are chosen to fit the network we manage and the building it runs in." },
    { title: "Setup when agreed", text: "When included in your agreement, we set up devices before they reach a desk, so staff can start working instead of waiting on configuration." },
  ],
  localTitle: "Planned with your IT strategy.",
  localText: [
    "Hardware lifecycle planning is part of our vCIO and IT strategy work for businesses across San Luis Obispo County and the Central Coast. Procurement connects that plan to the equipment your team actually uses.",
  ],
  faqs: [
    { q: "Do you only buy hardware for managed IT clients?", a: "Contact us to discuss your needs; procurement and setup are scoped in your agreement." },
    { q: "Can you set up new computers before they arrive?", a: "Yes, when setup is agreed as part of the work.", to: "/managed-it-services", linkLabel: "See managed IT services" },
    { q: "How is hardware priced?", a: "Hardware is quoted for the specific equipment you need. This page is not a quote — contact us to talk it through." },
  ],
};

export const Route = createFileRoute("/hardware-procurement")({
  head: () => buildSeo({ title: "Business Hardware Procurement in San Luis Obispo County", description, path: "/hardware-procurement", jsonLd: [serviceJsonLd("Hardware procurement", "/hardware-procurement", description, areas), faqJsonLd(data.faqs)] }),
  component: () => <ServiceDetailPage data={data} />,
});
