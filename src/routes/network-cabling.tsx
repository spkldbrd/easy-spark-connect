import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetailData } from "@/components/site/ServiceDetailPage";
import { buildSeo } from "@/lib/seo";
import { faqJsonLd, serviceJsonLd } from "@/lib/local-seo";
import image from "@/assets/svc-managed.jpg";

const description = "Network cabling for SLO County businesses: cabling path and WiFi review, structured cabling installation, and network closet organization from local engineers.";
const areas = [
  { "@type": "AdministrativeArea", name: "San Luis Obispo County" },
  { "@type": "AdministrativeArea", name: "Central Coast of California" },
];
const data: ServiceDetailData = {
  title: "Network cabling for Central Coast offices.",
  subtitle: "Structured cabling planned around your building, your WiFi, and the network it serves.",
  image,
  meta: ["Path & site review", "Structured cabling", "Closet organization"],
  introTitle: "Good networks start in the walls.",
  intro: [
    "Digital Solution plans and installs structured cabling for San Luis Obispo County and Central Coast business networks from our Atascadero headquarters. The same engineers who will support your network review where the cable goes and what it needs to connect.",
    "Cabling work is scoped in your agreement after a site review; nothing on this page is a quote.",
  ],
  sections: [
    { title: "Path & site review", text: "We review cabling paths, WiFi coverage, and landlord or building constraints before work starts, so the plan fits the space you actually have." },
    { title: "Structured cabling", text: "We install structured cabling for workstations, phones, access points, and network equipment, labeled so the next change is easier." },
    { title: "Network closet organization", text: "Tangled closets slow every repair. We organize and document existing cabling and equipment so problems can be traced quickly." },
    { title: "Supported with your network", text: "Because cabling is planned by the team that runs your network, switches, WiFi, and phones are considered together rather than as separate jobs." },
  ],
  localTitle: "Built for Central Coast buildings.",
  localText: [
    "From historic downtown storefronts to newer offices and tasting rooms, Central Coast buildings vary widely. We plan cabling around the building and coordinate with landlords where needed.",
  ],
  faqs: [
    { q: "Can you work in a leased office?", a: "Yes. We review building and landlord constraints during planning and coordinate the work around them." },
    { q: "Can you clean up our existing cabling?", a: "Yes. We can organize and document an existing network closet as part of the scoped work.", to: "/managed-it-services", linkLabel: "See managed IT services" },
    { q: "How much does cabling cost?", a: "Cabling is scoped in your agreement after a site review. This page is not a quote — contact us to talk through your space." },
  ],
};

export const Route = createFileRoute("/network-cabling")({
  head: () => buildSeo({ title: "Network & Structured Cabling in San Luis Obispo County", description, path: "/network-cabling", jsonLd: [serviceJsonLd("Network cabling", "/network-cabling", description, areas), faqJsonLd(data.faqs)] }),
  component: () => <ServiceDetailPage data={data} />,
});
