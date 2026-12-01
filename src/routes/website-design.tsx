import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetailData } from "@/components/site/ServiceDetailPage";
import { buildSeo } from "@/lib/seo";
import { faqJsonLd, serviceJsonLd } from "@/lib/local-seo";
import image from "@/assets/svc-cloud.jpg";

const description = "Website design and development for SLO County businesses, with hosting, domain, and email coordinated by the same local team that runs your IT.";
const areas = [
  { "@type": "AdministrativeArea", name: "San Luis Obispo County" },
  { "@type": "AdministrativeArea", name: "Central Coast of California" },
];
const data: ServiceDetailData = {
  title: "Website design & development for Central Coast businesses.",
  subtitle: "A website built and hosted by the team that already manages your domain, email, and network.",
  image,
  imageAlt: "Turquoise cloud illustration representing cloud-based website hosting.",
  meta: ["Design & development", "Website hosting", "Domain & email coordination"],
  introTitle: "Your website is part of your IT.",
  intro: [
    "Digital Solution designs and develops websites for San Luis Obispo County and Central Coast businesses from our Atascadero headquarters. Because we already look after many clients' domains, email, and Microsoft 365, the website is planned alongside the systems it depends on.",
    "Website work is scoped in your agreement based on what your business needs; nothing on this page is a quote.",
  ],
  sections: [
    { title: "Design & development", text: "We plan the pages, content, and structure your customers need, then build a site that presents your business clearly on phones and desktops." },
    { title: "Website hosting", text: "Website hosting can be included with your services, so there is one local team to call when the site needs an update or something stops working." },
    { title: "Domain & email coordination", text: "Domain records affect both your website and your email. We coordinate changes so launching or moving a site does not interrupt mail delivery for the office." },
    { title: "Ongoing changes", text: "Businesses change hours, staff, and services. We agree how updates are requested and handled so the site stays current after launch." },
  ],
  localTitle: "Local help for SLO County businesses.",
  localText: [
    "We work with offices, practices, wineries, and shops across San Luis Obispo County and the Central Coast. Website work can sit alongside our managed IT, Microsoft 365, and cybersecurity services, all from one local team.",
  ],
  faqs: [
    { q: "Do you host the websites you build?", a: "Website hosting can be part of your services. What is included is set out in your agreement." },
    { q: "Will a new website affect our email?", a: "It can if domain records are changed carelessly. We coordinate domain and email settings together so a launch does not interrupt mail.", to: "/microsoft-365", linkLabel: "See Microsoft 365 management" },
    { q: "How much does a website cost?", a: "Website work is scoped in your agreement based on your needs. This page is not a quote — contact us to talk it through." },
  ],
};

export const Route = createFileRoute("/website-design")({
  head: () => buildSeo({ title: "Website Design & Development in San Luis Obispo County", description, path: "/website-design", jsonLd: [serviceJsonLd("Website design & development", "/website-design", description, areas), faqJsonLd(data.faqs)] }),
  component: () => <ServiceDetailPage data={data} />,
});
