import { createFileRoute, Link } from "@tanstack/react-router";
import { CityPage, type CityPageData } from "@/components/site/CityPage";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/local-seo";

const description = "HIPAA-aware IT support for Templeton clinics and medical offices, plus managed IT, Microsoft 365, cybersecurity, and backups — typically within-the-hour on-site from Digital Solution.";
const city: CityPageData = {
  name: "Templeton",
  region: "North County · SLO",
  proximity: "Minutes from our Atascadero HQ · typically within the hour",
  tagline: "Clinic-ready IT for a hometown.",
  responseCopy: "Templeton is part of our North County service area: on-site support is typically within the hour, the same as Atascadero and Paso Robles. Most issues start with remote support the moment you call, and an engineer drives over when hands-on work is needed.",
  intro: <>
    <p>Templeton keeps its own identity between <Link to="/locations/atascadero" className="underline underline-offset-4 hover:text-white">Atascadero</Link> and <Link to="/locations/paso-robles" className="underline underline-offset-4 hover:text-white">Paso Robles</Link> — a small town with a Main Street people still walk, and a healthcare presence far larger than its size suggests. The hospital now known as Adventist Health Twin Cities — still often called Twin Cities Community Hospital locally — sits on Las Tablas Road, and clinics, specialists, and medical offices have grown up around it. Digital Solution provides IT services in Templeton with that reality in mind: here, an IT problem can mean a delayed patient, not just a slow afternoon.</p>
    <p>We help Templeton medical practices configure the technical safeguards behind their HIPAA responsibilities — access controls, MFA, backups, and documentation — while the practice and its advisers determine what the law requires. We also support the Main Street shops, professional offices, and local businesses that make Templeton feel like Templeton, from the same team that has served North County since 2015.</p>
  </>,
  highlights: [
    { label: "HIPAA-aware medical office IT", desc: "Role-based access to patient information, MFA configured and reviewed for staff accounts, and written documentation of the safeguards in place — the kind of record an insurer or HIPAA auditor questionnaire asks for. We support your HIPAA responsibilities; we do not promise compliance." },
    { label: "Within-the-hour, North County", desc: "Templeton is in our North County service area, so on-site support is typically within the hour when a workstation, printer, or network problem cannot wait for the next appointment block." },
    { label: "Recoverable records", desc: "Tested, versioned backups of servers, workstations, and cloud data, with a written recovery plan so the front desk knows what happens if a system goes down mid-clinic." },
  ],
  industries: [
    { title: "Medical practices & clinics", desc: "Exam-room workstations, front-desk check-in, e-prescribing, and scanned records all have to work every morning. We manage the devices and network, and coordinate with your practice-management and EHR vendors instead of leaving you between support lines." },
    { title: "Specialists & therapy offices", desc: "Smaller specialty, dental, and therapy offices often share space or staff and need clear boundaries on who sees which records. We set up separate accounts, permissions, and documented access reviews." },
    { title: "Main Street businesses", desc: "Shops, restaurants, and service businesses along Main Street need dependable checkout, email, and WiFi that keeps guests off the business network — supported by people who are minutes away." },
    { title: "Professional & home offices", desc: "Accountants, real estate, and owners running companies from home offices around Templeton get the same security, Microsoft 365 administration, and backups as a larger office." },
  ],
  areaSection: {
    title: "IT for Templeton medical offices, section by section.",
    intro: "Healthcare leads our work in Templeton. Here is how we approach the pieces a clinic depends on — always as technical safeguards that support your HIPAA program, never as a compliance guarantee.",
    places: [
      { name: "HIPAA-aware support", desc: "We configure access controls, MFA, audit-friendly account practices, and backups, and write down what is in place. That documentation can support an insurer or HIPAA auditor questionnaire. Your organization and its advisers decide what HIPAA requires of you." },
      { name: "Securing the practice", desc: <>Managed EDR, email protection, MFA, and managed patching agreed to suit the practice, plus a segmented network so guest WiFi stays away from clinical systems. See our <Link to="/cybersecurity" className="text-brand underline underline-offset-4">cybersecurity work</Link>.</> },
      { name: "Microsoft 365 for clinics", desc: <>Account lifecycle for new hires and departures, shared mailboxes for front desk and billing, file permissions on SharePoint and OneDrive, and MFA configured and reviewed for the practice. See <Link to="/microsoft-365" className="text-brand underline underline-offset-4">Microsoft 365 administration</Link>.</> },
      { name: "Backups, restores & uptime", desc: <>Tested, versioned backups and a written recovery plan. We test restores rather than assume, because a recycle bin is not a backup plan. See <Link to="/managed-backup" className="text-brand underline underline-offset-4">managed backup</Link>.</> },
    ],
  },
  neighborhoods: ["Main Street", "Las Tablas Road", "the medical offices near Adventist Health Twin Cities", "the ranches east of town"],
  faqs: [
    { q: "Can you help our Templeton medical office with HIPAA?", a: "We help configure the technical safeguards behind your HIPAA responsibilities — access controls, MFA, backups, and documentation that can support insurer or auditor questionnaires. Your practice and its advisers determine the legal requirements; we do not promise or certify compliance.", to: "/cybersecurity", linkLabel: "See cybersecurity" },
    { q: "How fast can you be on site in Templeton?", a: "Templeton is in our North County service area, so on-site support is typically within the hour, as it is in Atascadero and Paso Robles. Remote support usually starts as soon as you call." },
    { q: "Can you manage Microsoft 365 for our clinic?", a: "Yes. We handle account setup and removal as staff change, shared mailboxes, file permissions, licensing review, and MFA. A Microsoft 365 subscription does not by itself make a practice compliant; we configure it to support your safeguards.", to: "/microsoft-365", linkLabel: "See Microsoft 365 administration" },
    { q: "What happens to patient records if a system fails?", a: "We keep tested, versioned backups of servers, workstations, and cloud data, and agree a written recovery plan so you know what is restored first. Backup and disaster recovery is included in our managed IT agreements.", to: "/managed-backup", linkLabel: "See managed backup" },
    { q: "Do you only work with medical offices in Templeton?", a: "No. Healthcare is a focus, but we also support Main Street businesses, professional offices, and home-based businesses across Templeton." },
  ],
};

export const Route = createFileRoute("/locations/templeton")({
  head: () => buildSeo({ title: "IT Support for Medical Offices in Templeton, CA", description, path: "/locations/templeton", jsonLd: [businessJsonLd("Templeton"), serviceJsonLd("HIPAA-aware IT support & managed IT services in Templeton", "/locations/templeton", description, "Templeton"), faqJsonLd(city.faqs ?? [])] }),
  component: () => <CityPage city={city} />,
});
