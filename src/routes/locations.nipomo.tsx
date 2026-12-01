import { createFileRoute } from "@tanstack/react-router";
import { CityPage, type CityPageData } from "@/components/site/CityPage";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/local-seo";

const description = "IT services in Nipomo and South County: managed IT, cybersecurity, Microsoft 365, and typically same-day on-site support from Digital Solution.";
const areas = ["Nipomo", { "@type": "AdministrativeArea", name: "South San Luis Obispo County" }];
const city: CityPageData = {
  name: "Nipomo",
  region: "South County · SLO",
  proximity: "Atascadero HQ · typically same-day on-site",
  tagline: "Ranch, mesa, and main street.",
  responseCopy: "For Nipomo and the surrounding South County area, on-site visits are typically same-day when needed and confirmed with you when you call. Nipomo is not part of our North County within-the-hour service area.",
  intro: <>
    <p>Nipomo sits at the southern edge of San Luis Obispo County, where working agriculture and ranch land meet a growing residential and commercial corridor. Digital Solution provides IT services in Nipomo for the businesses that make that mix work: growers and ranch offices, professional practices, and the new storefronts and service companies along the South County corridor.</p>
    <p>Whether you need dependable IT support in Nipomo for a small office or fully managed IT services in Nipomo with one team responsible for devices, security, Microsoft 365, and backups, we start remotely and travel from our Atascadero headquarters when a visit is needed — typically the same day.</p>
  </>,
  highlights: [
    { label: "Office and field, connected", desc: "Remote access, shared records, and mobile devices set up so the office and the people out on the property work from the same information." },
    { label: "Security without the overhead", desc: "Managed EDR, email protection, MFA, and patching for teams that do not have time to think about IT — documented so you know what is in place." },
    { label: "Backups that are tested", desc: "Tested, versioned backups of servers, workstations, and cloud data, plus a written recovery plan for the systems your season depends on." },
  ],
  industries: [
    { title: "Agriculture & growers", desc: "Farm offices manage payroll, compliance records, and buyer communication on tight seasonal timelines. We keep those systems backed up and plan account changes around seasonal crews." },
    { title: "Ranching & rural properties", desc: "Ranch operations often rely on long-range WiFi, rural internet, and a few critical computers. We look after the network and devices so a single outage does not stop the business." },
    { title: "Professional offices", desc: "Accountants, insurance, real estate, and medical offices in Nipomo need controlled access to client records and dependable email. We manage Microsoft 365, devices, and security together." },
    { title: "Growing commercial corridor", desc: "New retail and service businesses opening along the South County corridor need networks, POS connectivity, and accounts set up correctly from day one. We help plan it before opening, not after." },
  ],
  neighborhoods: ["Old Town Nipomo", "the Nipomo Mesa", "Tefft Street", "the surrounding ranch land"],
  faqs: [
    { q: "How soon can you be on site in Nipomo?", a: "Visits are typically same-day when needed, and we confirm timing with you when you call. The within-the-hour response we offer in North County does not apply to Nipomo." },
    { q: "Do you support rural properties and ranch offices outside town?", a: "Yes. We support offices and properties around Nipomo and South County, including sites on rural internet. We review travel and access when we set up your support plan." },
    { q: "Can seasonal staff get temporary Microsoft 365 access?", a: "Yes. We plan accounts around roles and agreed start and end dates, then remove access and review licenses when the season ends.", to: "/microsoft-365", linkLabel: "See Microsoft 365 administration" },
    { q: "Is backup included in managed IT?", a: "Yes. Backup and disaster recovery is included in our managed IT agreements, with tested, versioned backups and a written recovery plan.", to: "/managed-backup", linkLabel: "See managed backup" },
  ],
};

export const Route = createFileRoute("/locations/nipomo")({
  head: () => buildSeo({ title: "IT Support & Managed IT Services in Nipomo, CA", description, path: "/locations/nipomo", jsonLd: [businessJsonLd(areas), serviceJsonLd("IT services & managed IT in Nipomo and South County", "/locations/nipomo", description, areas), faqJsonLd(city.faqs ?? [])] }),
  component: () => <CityPage city={city} />,
});
