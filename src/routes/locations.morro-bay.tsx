import { createFileRoute } from "@tanstack/react-router";
import { CityPage, type CityPageData } from "@/components/site/CityPage";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/local-seo";

const description = "IT support in Morro Bay and Los Osos / Baywood: managed IT, cybersecurity, Microsoft 365, and typically same-day on-site support from Digital Solution.";
const areas = ["Morro Bay", "Los Osos", "Baywood-Los Osos"];
const city: CityPageData = {
  name: "Morro Bay",
  region: "Estero Bay · Mid-County Coast",
  proximity: "Atascadero HQ · typically same-day on-site",
  tagline: "Harbor to the back bay.",
  responseCopy: "For Morro Bay, Los Osos, and Baywood, on-site visits are typically same-day when needed, confirmed with you when you call. This is not our North County within-the-hour service area; most issues start with remote support while a visit is scheduled.",
  intro: <>
    <p>Businesses in Morro Bay run on a different rhythm than an inland office park. Shops and restaurants along the Embarcadero follow the visitor season, harbor-side operations keep early hours, and downtown Morro Bay offices balance local clients with people passing through. Digital Solution provides IT support in Morro Bay built around those patterns, from the same Atascadero team that has served SLO County since 2015.</p>
    <p>Our IT services in Morro Bay cover the everyday work — help desk, devices, Microsoft 365, security, and backups — and the managed IT services Morro Bay businesses use when they want one team responsible for all of it. Most requests are solved remotely, and when someone needs to be on site we plan a visit, typically the same day.</p>
  </>,
  highlights: [
    { label: "Waterfront-ready networks", desc: "Business WiFi, guest access, and payment connectivity kept separate and documented, so a busy weekend on the Embarcadero does not slow the back office." },
    { label: "Microsoft 365 that stays tidy", desc: "Accounts, shared mailboxes, and file access set up around how small teams actually work, with access removed promptly when seasonal staff move on." },
    { label: "Backups you can restore", desc: "Tested, versioned backups of workstations and cloud data with a written recovery plan, so a failed laptop or deleted folder is an inconvenience, not a crisis." },
  ],
  industries: [
    { title: "Harbor & waterfront businesses", desc: "Embarcadero shops, restaurants, and harbor-related operations need dependable checkout and email in buildings that were not designed for modern networks. We plan WiFi coverage and vendor coordination around trading hours." },
    { title: "Downtown offices", desc: "Professional and service offices in downtown Morro Bay rely on shared files, scanners, and secure remote access. We manage the devices and accounts and keep a clear record of who can reach what." },
    { title: "Lodging & visitor services", desc: "Inns and visitor-serving businesses need guest connectivity that never touches business records. We segment networks and keep the systems behind reservations and payments patched and monitored." },
    { title: "Home-based businesses", desc: "Many local owners run their companies from a home office. We bring the same security, backups, and Microsoft 365 administration to a one-desk operation as to a full office." },
  ],
  areaSection: {
    title: "Managed IT in Los Osos and Baywood.",
    intro: "Just across the bay, Los Osos and Baywood are close-knit coastal communities with a business mix all their own. Our managed IT and IT services extend here as part of the same Morro Bay coverage — no separate contract, same engineers.",
    places: [
      { name: "Los Osos", desc: "Los Osos businesses tend to be small offices and local services that serve their own neighbors. We help them run dependable email, protected devices, and backups without needing an IT person on staff, and we schedule on-site visits, typically same-day, when remote support is not enough." },
      { name: "Baywood", desc: "Baywood's visitor-serving businesses and residents who run companies from home offices often work on residential internet. We secure those connections, set up reliable Microsoft 365 access, and make sure important files are backed up off the device." },
    ],
  },
  neighborhoods: ["the Embarcadero", "downtown Morro Bay", "the harbor", "Los Osos", "Baywood"],
  faqs: [
    { q: "Do you cover Los Osos and Baywood as well as Morro Bay?", a: "Yes. Los Osos and Baywood are part of our Morro Bay coverage. Offices, visitor-serving businesses, and home-based businesses there get the same managed IT, security, and support plans." },
    { q: "How quickly can someone be on site in Morro Bay?", a: "On-site visits are typically same-day when needed, and we confirm timing with you when you call. Our within-the-hour response applies to North County (Atascadero, Paso Robles, Templeton), not Morro Bay, Los Osos, or Baywood." },
    { q: "Can you manage our Microsoft 365 accounts?", a: "Yes. We handle account setup and removal, licensing review, shared mailboxes, and file access, and review MFA and sign-in settings.", to: "/microsoft-365", linkLabel: "See Microsoft 365 administration" },
    { q: "Are our files and email backed up?", a: "Backup and disaster recovery is included in our managed IT agreements: tested, versioned backups of servers, workstations, and cloud data, with a written recovery plan. Microsoft 365 recycle bins are not a substitute for a reviewed backup plan.", to: "/managed-backup", linkLabel: "See managed backup" },
  ],
};

export const Route = createFileRoute("/locations/morro-bay")({
  head: () => buildSeo({ title: "IT Support & Managed IT Services in Morro Bay, CA", description, path: "/locations/morro-bay", jsonLd: [businessJsonLd(areas), serviceJsonLd("IT support & managed IT services in Morro Bay, Los Osos, and Baywood", "/locations/morro-bay", description, areas), faqJsonLd(city.faqs ?? [])] }),
  component: () => <CityPage city={city} />,
});
