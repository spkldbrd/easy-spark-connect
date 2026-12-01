import { createFileRoute } from "@tanstack/react-router";
import { CityPage, type CityPageData } from "@/components/site/CityPage";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/local-seo";

const description = "IT support in Santa Margarita for local shops, ranches, contractors, and small offices: managed IT, Microsoft 365, cybersecurity, backups, and help from nearby Atascadero.";
const areas = ["Santa Margarita"];
const city: CityPageData = {
  name: "Santa Margarita",
  region: "Central Coast · Highway 58",
  proximity: "Atascadero HQ · just up the road",
  tagline: "Local help, just up the road.",
  responseCopy: "Santa Margarita is close to our Atascadero headquarters. Most issues begin with remote support, and we confirm on-site availability when you call. Our advertised within-the-hour response applies to Atascadero, Paso Robles, and Templeton, not Santa Margarita.",
  intro: <>
    <p>Santa Margarita's businesses run lean: local shops and services along El Camino Real, contractors and home-based teams, and ranch and agricultural operations beyond town. Digital Solution provides IT support in Santa Margarita from our nearby Atascadero headquarters, serving SLO County since 2015.</p>
    <p>Our managed IT services in Santa Margarita give small teams one local partner for help desk, computers, Microsoft 365, security, and backups. We solve most issues remotely and arrange on-site help when needed, without sending you through a distant call center.</p>
  </>,
  highlights: [
    { label: "One call for everyday IT", desc: "Email, computers, printers, WiFi, and vendor issues handled by the same local team, with a clear record of how your systems are set up." },
    { label: "Secure work from anywhere", desc: "Protected email, devices, and remote access for owners and staff moving between a storefront, job site, ranch office, or home desk." },
    { label: "Backups you can recover from", desc: "Business records and shared files backed up away from the computer or building, with restores tested rather than assumed." },
  ],
  industries: [
    { title: "Local shops & services", desc: "Independent businesses need dependable checkout, internet, email, and back-office systems without an IT person on staff. We keep the setup practical and support it when something changes." },
    { title: "Contractors & trades", desc: "Teams working between the office and job sites need reliable phones and laptops, shared files, and secure access to estimates and accounting records." },
    { title: "Ranch & agricultural offices", desc: "Ranch and agricultural businesses need their office systems, connectivity, and records to stay dependable. We support the technology behind the operation and plan backups around what cannot be replaced." },
    { title: "Home-based & professional offices", desc: "A small office still needs business-grade email security, managed devices, and recoverable files. We scope support to the systems you actually use." },
  ],
  neighborhoods: ["El Camino Real", "Highway 58", "the historic downtown district", "Santa Margarita Ranch", "the Santa Margarita Lake area"],
  faqs: [
    { q: "Do you provide on-site IT support in Santa Margarita?", a: "Yes. We start with remote support where practical and arrange an on-site visit from our Atascadero headquarters when hands-on help is needed. We confirm availability when you call; Santa Margarita is not included in our advertised within-the-hour response area." },
    { q: "Can you support a business with only a few computers?", a: "Yes. We support small teams and scope managed IT around your devices, users, security needs, and budget rather than requiring a large office.", to: "/managed-it-services", linkLabel: "See managed IT services" },
    { q: "Can you manage our Microsoft 365 email and files?", a: "Yes. We handle account setup and removal, licensing review, email security, shared mailboxes, and file access as part of an agreed support plan.", to: "/microsoft-365", linkLabel: "See Microsoft 365 management" },
    { q: "Do you also serve Atascadero and San Luis Obispo?", a: "Yes. Our headquarters is in nearby Atascadero, and we provide managed IT and on-site support throughout San Luis Obispo County, including San Luis Obispo." },
  ],
};

export const Route = createFileRoute("/locations/santa-margarita")({
  head: () => buildSeo({
    title: "IT Support & Managed IT Services in Santa Margarita, CA",
    description,
    path: "/locations/santa-margarita",
    jsonLd: [
      businessJsonLd(areas),
      serviceJsonLd("IT support & managed IT services in Santa Margarita", "/locations/santa-margarita", description, areas),
      faqJsonLd(city.faqs ?? []),
    ],
  }),
  component: () => <CityPage city={city} />,
});
