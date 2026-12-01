import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetailData } from "@/components/site/ServiceDetailPage";
import { buildSeo } from "@/lib/seo";
import { faqJsonLd, serviceJsonLd } from "@/lib/local-seo";
import voipImage from "@/assets/svc-voip.webp";

const description = "Business VoIP for SLO County offices: cloud phone system, SMS and video, fiber plus LTE failover, and SD-WAN, supported by the same local team that runs your network.";
const areas = [
  { "@type": "AdministrativeArea", name: "San Luis Obispo County" },
  { "@type": "AdministrativeArea", name: "Central Coast of California" },
];
const data: ServiceDetailData = {
  title: "Business phone systems for Central Coast offices.",
  subtitle: "Cloud calling anywhere your team works — designed and supported by the same team that runs your network.",
  image: voipImage,
  meta: ["Cloud PBX", "SMS & video", "Fiber + LTE failover", "SD-WAN"],
  introTitle: "Phones that belong to your IT, not beside it.",
  intro: [
    "Digital Solution provides business VoIP for San Luis Obispo County and Central Coast businesses from our Atascadero headquarters. Calls run in the cloud, so your team can answer from the office, from home, or on the road.",
    "Because your phones are supported by the same team that runs your network, call quality, internet connections, and devices are handled together. Phone service is scoped in your agreement; nothing on this page is a quote.",
  ],
  sections: [
    { title: "Cloud PBX", text: "A cloud phone system replaces on-site phone hardware, so your business numbers, call routing, and extensions are managed centrally and follow your team wherever they work." },
    { title: "SMS & video", text: "Business texting and video calling sit alongside voice, giving staff one supported set of tools for staying in touch with customers and each other." },
    { title: "Fiber + LTE failover", text: "Phones depend on the internet connection under them. We plan connectivity with failover so an outage on one line does not have to silence the office. Fiber availability depends on your location, so we confirm what is available at your address." },
    { title: "SD-WAN", text: "SD-WAN manages traffic across your available internet connections, so calls and critical applications can stay on the healthiest path. We design it together with your phones and network rather than as a separate box." },
    { title: "Supported with your network", text: "When a call drops or audio cuts out, there is no finger-pointing between a phone provider and an IT provider. The same engineers look at the phones, the network, and the connection." },
  ],
  localTitle: "Local support for SLO County businesses.",
  localText: [
    "We work with offices, practices, and shops across San Luis Obispo County and the Central Coast, from North County to the Five Cities. Phone service can sit alongside our managed IT, cybersecurity, and Microsoft 365 work, all from one local team.",
  ],
  faqs: [
    { q: "Can my team take calls away from the office?", a: "Yes. Business VoIP is cloud calling, so staff can work anywhere your team works, with the same business numbers." },
    { q: "What happens if our internet goes down?", a: "We plan connectivity with fiber and LTE failover where appropriate, so phones have a backup path when the primary connection fails. Fiber availability depends on location." },
    { q: "Do you support the network the phones run on?", a: "Yes. The same team that runs your network supports your phones, so call quality issues are diagnosed in one place.", to: "/managed-it-services", linkLabel: "See managed IT services" },
    { q: "How much does business VoIP cost?", a: "Phone service is scoped in your agreement based on your office, users, and connectivity. Website copy is not a quote — contact us to talk through your needs." },
  ],
};

export const Route = createFileRoute("/business-voip")({
  head: () => buildSeo({ title: "Business VoIP & Cloud Phone Systems in San Luis Obispo County", description, path: "/business-voip", jsonLd: [serviceJsonLd("Business VoIP", "/business-voip", description, areas), faqJsonLd(data.faqs)] }),
  component: () => <ServiceDetailPage data={data} />,
});
