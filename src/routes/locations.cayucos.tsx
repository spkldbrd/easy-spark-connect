import { createFileRoute } from "@tanstack/react-router";
import { CityPage, type CityPageData } from "@/components/site/CityPage";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/local-seo";

const description = "IT support in Cayucos for Ocean Avenue shops, restaurants, inns, and home-based businesses: managed IT, Microsoft 365, backups, and typically same-day on-site visits.";
const areas = ["Cayucos"];
const city: CityPageData = {
  name: "Cayucos",
  region: "North Coast · Highway 1",
  proximity: "Atascadero HQ · typically same-day on-site",
  tagline: "Small town, steady systems.",
  responseCopy: "For Cayucos, on-site visits are typically same-day when needed, confirmed with you when you call. Cayucos is not part of our North County within-the-hour service area; most issues start with remote support while a visit is scheduled.",
  intro: <>
    <p>Cayucos is a tight-knit, unincorporated town on Highway 1, just north of Morro Bay. Its compact downtown along Ocean Avenue runs on independent shops, restaurants, and inns that serve a year-round community and a busy visitor season. Digital Solution provides IT support in Cayucos from our Atascadero headquarters, serving SLO County since 2015.</p>
    <p>Our managed IT services in Cayucos fit small teams that cannot afford a full-time IT person: help desk, devices, Microsoft 365, security, and backups handled by one local team. Most requests are solved remotely, and on-site visits are typically same-day.</p>
  </>,
  highlights: [
    { label: "Checkout that keeps up", desc: "Payment and business WiFi kept separate from guest access, so a summer weekend crowd on Ocean Avenue does not slow the register." },
    { label: "Accounts for seasonal staff", desc: "Microsoft 365 and device access added when the visitor season starts and removed promptly when it ends." },
    { label: "Backups off the premises", desc: "Reservations, bookkeeping, and shared files backed up away from the building, with restores tested." },
  ],
  industries: [
    { title: "Ocean Avenue shops", desc: "Independent retailers need dependable checkout, inventory, and email from small storefronts. We keep the systems simple, patched, and documented." },
    { title: "Restaurants & cafés", desc: "Kitchens and front-of-house teams depend on ordering and payment systems during the rush. We plan connectivity and vendor coordination around service hours." },
    { title: "Inns & vacation lodging", desc: "Guest internet should never touch the systems behind reservations and payments. We segment networks and monitor the business side." },
    { title: "Home-based businesses", desc: "Many Cayucos residents run companies from home, from the hills above town to the ranch country around it. We bring office-grade security and backups to a home desk." },
  ],
  neighborhoods: ["Ocean Avenue", "the Cayucos Pier", "Cayucos State Beach", "Estero Bluffs", "the ranch and hill country around town"],
  faqs: [
    { q: "How quickly can someone be on site in Cayucos?", a: "On-site visits are typically same-day when needed, and we confirm timing when you call. Our within-the-hour response applies to North County (Atascadero, Paso Robles, Templeton), not Cayucos." },
    { q: "We are a very small shop. Is managed IT worth it?", a: "Many of our clients are small teams. Managed IT gives you one local team responsible for devices, email, security, and backups, scoped to what you actually need.", to: "/managed-it-services", linkLabel: "See managed IT services" },
    { q: "Can you keep guest WiFi away from our business systems?", a: "Yes. We separate guest access from payment and office networks and document how it is set up." },
    { q: "Do you also cover Morro Bay?", a: "Yes. Morro Bay, just south on Highway 1, has its own page covering the Embarcadero, Los Osos, and Baywood." },
  ],
};

export const Route = createFileRoute("/locations/cayucos")({
  head: () => buildSeo({ title: "IT Support & Managed IT Services in Cayucos, CA", description, path: "/locations/cayucos", jsonLd: [businessJsonLd(areas), serviceJsonLd("IT support & managed IT services in Cayucos", "/locations/cayucos", description, areas), faqJsonLd(city.faqs ?? [])] }),
  component: () => <CityPage city={city} />,
});
