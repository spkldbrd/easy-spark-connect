import { createFileRoute } from "@tanstack/react-router";
import { CityPage, type CityPageData } from "@/components/site/CityPage";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/local-seo";

const description = "IT services in Arroyo Grande and the Five Cities: managed IT, cybersecurity, Microsoft 365, and typically same-day on-site support from Digital Solution.";
const city: CityPageData = {
  name: "Arroyo Grande",
  region: "South County · Five Cities",
  proximity: "Atascadero HQ · typically same-day on-site",
  tagline: "Village to the coast.",
  responseCopy: "For Arroyo Grande and the Five Cities, on-site support is typically same-day. We coordinate travel and access with your staff; South County is not our North County within-the-hour service area.",
  intro: <>
    <p>Arroyo Grande businesses connect a working agricultural community with the Village, coastal retail, and visitor-serving hospitality. Digital Solution provides IT services in Arroyo Grande with support that takes those differences seriously: an office managing farm operations has different priorities from a busy storefront or a medical practice.</p>
    <p>We support businesses across Grover Beach, Pismo Beach, and Oceano as well as Arroyo Grande. Our engineers work remotely where practical and travel from our Atascadero headquarters for typically same-day on-site needs. We plan maintenance around trading hours, patient appointments, and seasonal demand rather than assume every business closes at five.</p>
  </>,
  highlights: [
    { label: "Coastal storefronts & hospitality", desc: "Business and guest WiFi separated, point-of-sale connectivity checked, and vendor support coordinated so a network change does not interrupt the next transaction or guest check-in." },
    { label: "Office systems with clear ownership", desc: "Microsoft 365 accounts, shared files, printers, and backups administered for professional and medical offices, with documented access for staff changes and outside collaborators." },
    { label: "South County visits, planned honestly", desc: "Typically same-day on-site support when a visit is needed. We confirm scheduling, travel, and building access; we do not advertise the North County hour-based response in the Five Cities." },
  ],
  industries: [
    { title: "Village retail & services", desc: "Independent shops and service businesses need reliable checkout, email, and back-office systems. We coordinate with POS vendors and plan network maintenance around opening hours and foot traffic." },
    { title: "Agriculture & supporting offices", desc: "Farm management, suppliers, and related professional teams depend on shared records, remote access, and dependable backups. We review how office systems connect to field work and seasonal staffing." },
    { title: "Hospitality & coastal retail", desc: "Pismo Beach lodging, Grover Beach businesses, and Oceano visitor services need dependable connectivity without giving guest devices access to business records. We address WiFi coverage, account security, and vendor dependencies together." },
    { title: "Medical & professional offices", desc: "Arroyo Grande practices and professional firms need controlled access to patient or client information, recoverable records, and documented security practices. We support technical safeguards without claiming a software purchase ensures compliance." },
  ],
  neighborhoods: ["the Village", "Grand Avenue", "Grover Beach", "Pismo Beach", "Oceano"],
  faqs: [
    { q: "Do you provide IT support beyond Arroyo Grande?", a: "Yes. Our South County coverage includes businesses in Grover Beach, Pismo Beach, and Oceano. We review locations and travel needs when agreeing your support plan." },
    { q: "How soon can an engineer be on site in the Five Cities?", a: "Typically the same day when hands-on support is needed. We confirm availability, travel, and access with your staff. The within-the-hour North County claim does not apply to Arroyo Grande or the coastal communities." },
    { q: "Can you support our POS and guest WiFi?", a: "We support the network those systems depend on and coordinate with your POS or hospitality software provider. Guest WiFi is kept separate from business systems, and maintenance is planned around your operating hours." },
    { q: "Can seasonal workers have limited Microsoft 365 access?", a: "Yes. We can plan accounts and permissions around job roles and agreed start and end dates, then review licenses and remove access when the season finishes.", to: "/microsoft-365", linkLabel: "See Microsoft 365 administration" },
  ],
};

export const Route = createFileRoute("/locations/arroyo-grande")({
  head: () => buildSeo({ title: "IT Support & Managed IT Services in Arroyo Grande, CA", description, path: "/locations/arroyo-grande", jsonLd: [businessJsonLd("Arroyo Grande"), serviceJsonLd("Managed IT, cybersecurity & Microsoft 365 in Arroyo Grande", "/locations/arroyo-grande", description, "Arroyo Grande"), faqJsonLd(city.faqs ?? [])] }),
  component: () => <CityPage city={city} />,
});