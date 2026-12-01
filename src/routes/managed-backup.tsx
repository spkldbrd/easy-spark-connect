import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetailData } from "@/components/site/ServiceDetailPage";
import { buildSeo } from "@/lib/seo";
import { faqJsonLd, serviceJsonLd } from "@/lib/local-seo";
import backupImage from "@/assets/svc-backup.jpg";

const description = "Managed backup for SLO County businesses: business continuity, data, email and cloud recovery, near-instant server restoration — included with managed IT or on its own.";
const areas = [
  { "@type": "AdministrativeArea", name: "San Luis Obispo County" },
  { "@type": "AdministrativeArea", name: "Central Coast of California" },
];
const data: ServiceDetailData = {
  title: "Managed backup for Central Coast businesses.",
  subtitle: "Business continuity, data and email recovery, and near-instant server restoration — from the local engineers who already know your systems.",
  image: backupImage,
  meta: ["Business continuity", "Data & email recovery", "Cloud recovery", "Near-instant server restoration"],
  introTitle: "A recovery plan, not just a backup job.",
  intro: [
    "A backup only matters on the day you need it back. Digital Solution provides managed backup and disaster recovery for San Luis Obispo County and Central Coast businesses from our Atascadero headquarters, covering servers, workstations, cloud data, and email.",
    "Backup is included in our managed IT agreements, and it is also available on its own for businesses that only need this piece. Either way, we document what is protected, test that it can be restored, and write down how recovery will work before anything goes wrong.",
  ],
  sections: [
    { title: "Business continuity", text: "We plan backup around how your business actually operates: which systems have to come back first, who needs access, and what the office does while recovery is underway. The result is a written recovery plan your team can follow, not a setting buried in a backup console." },
    { title: "Full backup coverage", text: "Servers, workstations, cloud data, and email are scoped together so nothing important sits outside the plan. We review what each system holds and agree what needs protecting, rather than assuming a default policy fits every office." },
    { title: "Near-instant server restoration", text: "When a server fails, the goal is getting your team working again quickly. Our server backups are set up for near-instant restoration, so a hardware failure or bad update does not have to mean days of downtime while equipment is replaced." },
    { title: "Data & email recovery", text: "Deleted files, overwritten folders, and lost mailboxes are the everyday side of backup. We restore individual files, folders, and email when someone needs them, and help after an account compromise or a staff departure leaves records out of reach." },
    { title: "Cloud recovery", text: "Cloud services keep running, but that is not the same as having your data backed up. We scope backup for cloud data such as Microsoft 365 mail and files, and coordinate it with your tenant administration." },
    { title: "Regularly tested backups", text: "Backups are checked and test restores are performed regularly, so we know recovery works instead of hoping it does. Results feed back into the written recovery plan when systems or priorities change." },
  ],
  localTitle: "Local recovery for SLO County offices.",
  localText: [
    "We are based at our Atascadero home office and work with businesses across San Luis Obispo County and the Central Coast — from wineries and medical practices in North County to professional offices in San Luis Obispo and the Five Cities.",
    "Because the same team that runs your network also runs your backups, recovery is coordinated with your servers, workstations, and Microsoft 365 rather than handed to a separate provider. When on-site work is needed to bring a system back, local engineers can be there.",
  ],
  faqs: [
    { q: "Is backup included in managed IT?", a: "Yes. Backup is included in our managed IT agreements, with the specific systems and scope confirmed in the agreement.", to: "/managed-it-services", linkLabel: "See managed IT services" },
    { q: "Can we get managed backup on its own?", a: "Yes. Businesses that already handle the rest of their IT can engage us for backup and recovery only. We start by reviewing your current backups and what needs protecting." },
    { q: "What do you back up?", a: "Servers, workstations, cloud data, and email. We agree with you which systems and data are in scope and document it in the recovery plan." },
    { q: "Do you back up Microsoft 365?", a: "Yes. Microsoft 365 mail and files can be included as part of cloud recovery, coordinated with tenant administration.", to: "/microsoft-365", linkLabel: "See Microsoft 365 management" },
    { q: "How do you know a backup will actually restore?", a: "We test restores regularly and keep a written recovery plan, so recovery is proven rather than assumed. Backup also works alongside our wider security approach.", to: "/cybersecurity", linkLabel: "See our cybersecurity approach" },
  ],
};

export const Route = createFileRoute("/managed-backup")({
  head: () => buildSeo({ title: "Managed Backup & Disaster Recovery in San Luis Obispo County", description, path: "/managed-backup", jsonLd: [serviceJsonLd("Managed backup & disaster recovery", "/managed-backup", description, areas), faqJsonLd(data.faqs)] }),
  component: () => <ServiceDetailPage data={data} />,
});
