import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetailData } from "@/components/site/ServiceDetailPage";
import { buildSeo } from "@/lib/seo";
import { faqJsonLd, serviceJsonLd } from "@/lib/local-seo";
import cloudImage from "@/assets/svc-cloud.jpg";

const description = "Microsoft 365 managed services for SLO County firms: tenant administration, licensing, SharePoint, migrations, MFA, and backups from local IT engineers.";
const data: ServiceDetailData = {
  title: "Microsoft 365 management for SLO County.",
  subtitle: "Tenant administration, secure collaboration, and local Microsoft 365 support from the engineers who already understand your network.",
  image: cloudImage,
  meta: ["Tenant administration", "Licensing cleanup", "Identity, MFA & SSO", "Cloud data backup"],
  introTitle: "An administered tenant. Not just a subscription.",
  intro: [
    "Buying Microsoft 365 licenses is the easy part. Someone still needs to manage permissions, remove former staff accounts, investigate mail problems, and make sure your files can be recovered. Digital Solution provides Microsoft 365 managed services for Central Coast businesses from our Atascadero headquarters.",
    "We start by reviewing your tenant, account ownership, licenses, mail flow, and recovery arrangements. Then we document what needs changing and who can approve it. Your office gets a clear administration process rather than a collection of settings that only one employee understands.",
  ],
  sections: [
    { title: "Tenant administration & licensing", text: "We manage user creation, shared mailboxes, groups, administrator roles, and departures. Licensing cleanup compares assigned subscriptions with the applications people actually need, so unused accounts and overlapping products can be identified before renewal. Microsoft licensing charges and IT management scope are confirmed separately in your agreement." },
    { title: "Exchange & everyday email", text: "Support covers mailbox access, aliases, shared calendars, delivery issues, and email authentication settings. We review forwarding and mailbox permissions when staff roles change, and coordinate changes with your domain and website providers so an email change does not become an office-wide outage." },
    { title: "SharePoint, Teams & file permissions", text: "We organize sites and document libraries around the way your team works, with ownership and access rules for client files, internal operations, and outside collaborators. The aim is a usable structure with fewer duplicate files and fewer folders shared with everyone by accident." },
    { title: "Identity, MFA & account lifecycle", text: "We configure multifactor authentication and review sign-in protections appropriate to your licenses and workflows. New hires, seasonal workers, and departing staff follow a documented process for access, device setup, and account removal. Where your applications support it, we can help set up single sign-on (SSO) so staff use their Microsoft 365 identity instead of separate passwords. Security changes are coordinated with your wider cybersecurity plan." },
    { title: "Azure cost review", text: "For clients who use Azure, we review subscriptions and resources against what is actually in use, and flag idle or oversized services before the next invoice. Changes are agreed with you before anything is resized or removed." },
    { title: "Migrations from Google or on-premises", text: "A migration starts with an inventory of mailboxes, file shares, calendars, and applications that depend on the old system. We plan data mapping, test representative users, schedule cutover, and support staff afterward. Google Workspace and older on-premises Exchange or file servers need different plans; neither should be moved with a one-size-fits-all checklist." },
    { title: "Backup & recovery of Microsoft 365 data", text: "Retention and recycle bins are not a substitute for a reviewed backup plan. We scope backup coverage for Exchange, OneDrive, and SharePoint, agree retention and recovery needs, and test restores. This matters when a file is deleted, an account is compromised, or a departure leaves the team without access to important records." },
  ],
  localTitle: "Built around Central Coast working patterns.",
  localText: [
    "A winery may need temporary staff accounts during harvest and tasting-room expansion, then a clean offboarding process when the season ends. A legal or accounting office needs predictable access to client documents during deadlines. Medical practices need access controls and documentation that support their HIPAA responsibilities, not an unsupported promise that a subscription makes them compliant.",
    "We connect cloud administration to the devices and networks staff use in Atascadero, Paso Robles, San Luis Obispo, and the Five Cities. Remote support handles many tenant issues; on-site work is same-hour in North County and typically same-day in SLO and South County when a visit is needed, with weekly scheduled SLO visits.",
  ],
  faqs: [
    { q: "Can you manage our existing Microsoft 365 tenant?", a: "Yes. We review the existing tenant, confirm administrator ownership, document licenses and permissions, and agree changes before taking over day-to-day administration. You do not need to create a new tenant simply to change IT providers." },
    { q: "Is Microsoft 365 administration included with managed IT?", a: "Microsoft 365 administration can be part of your managed IT agreement. The scope identifies account management, support, security settings, backups, and any separate Microsoft subscription costs. We confirm these details against your environment rather than assume every plan includes the same licensing." },
    { q: "Can you migrate us from Google Workspace or an old server?", a: "Yes. We inventory the data and dependencies, plan a cutover window, test access, and provide post-migration help. File permissions, shared mailboxes, calendar behavior, and line-of-business applications are reviewed before moving anything." },
    { q: "Does Microsoft 365 make a medical or legal office compliant?", a: "No subscription makes a business compliant by itself. We help configure access controls, MFA, backup, and documentation to support your obligations; your organization and advisers determine the applicable legal requirements.", to: "/cybersecurity", linkLabel: "See our cybersecurity approach" },
    { q: "Why back up Microsoft 365 separately?", a: "Retention tools have specific limits and purposes. A separate backup plan can provide recovery options for accidental deletion, account compromise, or lost access. We review which data needs protection and test recovery instead of assuming it is covered." },
  ],
};

export const Route = createFileRoute("/microsoft-365")({
  head: () => buildSeo({ title: "Microsoft 365 Management for SLO County Businesses", description, path: "/microsoft-365", jsonLd: [serviceJsonLd("Microsoft 365 managed services", "/microsoft-365", description), faqJsonLd(data.faqs)] }),
  component: () => <ServiceDetailPage data={data} />,
});