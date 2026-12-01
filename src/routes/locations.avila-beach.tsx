import { createFileRoute } from "@tanstack/react-router";
import { CityPage, type CityPageData } from "@/components/site/CityPage";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/local-seo";

const description = "IT support in Avila Beach for Front Street restaurants, shops, lodging, and Port San Luis area businesses: managed IT, security, and typically same-day on-site visits.";
const areas = ["Avila Beach"];
const city: CityPageData = {
  name: "Avila Beach",
  region: "San Luis Bay · South of SLO",
  proximity: "Atascadero HQ · typically same-day on-site",
  tagline: "Front Street to the harbor.",
  responseCopy: "For Avila Beach, on-site visits are typically same-day when needed, confirmed with you when you call. Avila Beach is not part of our North County within-the-hour service area; most issues start with remote support while a visit is scheduled.",
  intro: <>
    <p>Avila Beach is a small beach town at the end of Avila Beach Drive, about eight miles south of San Luis Obispo — its own community, separate from the Five Cities. Restaurants and shops line Front Street and the beachfront promenade right on the sand, while Port San Luis and the Harford Pier, farther along the drive, form the working harbor. Digital Solution provides IT support in Avila Beach from our Atascadero headquarters, serving SLO County since 2015.</p>
    <p>Our managed IT services in Avila Beach give small teams one local partner for help desk, devices, Microsoft 365, security, and backups. Most requests are solved remotely, and on-site visits are typically same-day.</p>
  </>,
  highlights: [
    { label: "Beachfront-ready connectivity", desc: "Business, payment, and guest networks kept separate and documented, so a crowded promenade weekend does not reach the back office." },
    { label: "Seasonal access, handled", desc: "Accounts and devices for seasonal staff set up quickly and removed promptly when the season winds down." },
    { label: "Recoverable records", desc: "Bookings, bookkeeping, and shared files backed up off the premises, with restores tested." },
  ],
  industries: [
    { title: "Front Street restaurants", desc: "Ordering and payment systems on the promenade need to work through the busiest hours. We plan connectivity and coordinate vendors around service." },
    { title: "Shops & visitor services", desc: "Small retailers and visitor businesses need reliable checkout and email without an IT person on staff. We keep systems patched and simple." },
    { title: "Lodging", desc: "Guest internet should stay apart from reservations and payments. We segment networks and monitor the business side." },
    { title: "Harbor-area businesses", desc: "Businesses near Port San Luis and the Harford Pier often work in buildings exposed to the coast. We plan equipment placement and remote support around that." },
  ],
  neighborhoods: ["Front Street", "the beachfront promenade", "Avila Beach Drive", "Port San Luis", "the Harford Pier"],
  faqs: [
    { q: "How quickly can someone be on site in Avila Beach?", a: "On-site visits are typically same-day when needed, and we confirm timing when you call. Our within-the-hour response applies to North County (Atascadero, Paso Robles, Templeton), not Avila Beach." },
    { q: "Is Avila Beach covered under your Five Cities service?", a: "Avila Beach is its own community, and we serve it directly. Our Arroyo Grande page covers the Five Cities separately." },
    { q: "Can you manage our Microsoft 365 accounts?", a: "Yes. We handle account setup and removal, licensing review, shared mailboxes, and file access.", to: "/microsoft-365", linkLabel: "See Microsoft 365 management" },
    { q: "Do you also serve San Luis Obispo?", a: "Yes. San Luis Obispo, just up Avila Beach Drive and Highway 101, has its own page." },
  ],
};

export const Route = createFileRoute("/locations/avila-beach")({
  head: () => buildSeo({ title: "IT Support & Managed IT Services in Avila Beach, CA", description, path: "/locations/avila-beach", jsonLd: [businessJsonLd(areas), serviceJsonLd("IT support & managed IT services in Avila Beach", "/locations/avila-beach", description, areas), faqJsonLd(city.faqs ?? [])] }),
  component: () => <CityPage city={city} />,
});
