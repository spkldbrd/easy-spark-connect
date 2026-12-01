import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetailData } from "@/components/site/ServiceDetailPage";
import { buildSeo } from "@/lib/seo";
import { faqJsonLd, serviceJsonLd } from "@/lib/local-seo";
import securityImage from "@/assets/svc-security.jpg";

const description = "Cybersecurity for San Luis Obispo County businesses: managed EDR, email protection, MFA, patching, training, and insurer documentation from local engineers.";
const data: ServiceDetailData = {
  title: "Cybersecurity for SLO County businesses.",
  subtitle: "Practical protection from the same engineers who run your network. Clear priorities, managed controls, and documentation you can actually use.",
  image: securityImage,
  meta: ["Managed EDR", "Email & identity", "Managed patching", "Security documentation"],
  introTitle: "Security is an operating practice, not a box to buy.",
  intro: [
    "An endpoint agent does little good if nobody reviews its alerts. MFA loses value when former staff still have access. Digital Solution connects cybersecurity to everyday IT operations for San Luis Obispo County businesses: the accounts, devices, email, and backups your team relies on.",
    "We begin with an inventory and a discussion of your business risks. A medical practice, a downtown law firm, and a winery with seasonal staff have different access needs. We prioritize the gaps, document the agreed work, and maintain the controls alongside your network rather than hand you a report and disappear.",
  ],
  sections: [
    { title: "Managed endpoint detection & response", text: "Our managed EDR is backed by a 24/7/365 SOC partner, and 24/7 SOC coverage is also available for remote monitoring (RMM). EDR helps identify suspicious activity on managed computers and servers. We deploy and maintain the agreed coverage, review alerts, and coordinate isolation or investigation when needed. Supported devices and response responsibilities are defined in your service scope so there is no ambiguity about who acts." },
    { title: "Email protection & account security", text: "We review filtering, domain authentication, risky forwarding rules, and access to shared mailboxes. MFA and administrator-role reviews reduce reliance on passwords alone. When an account is compromised, email, device, and identity checks are handled together instead of treating each as a separate problem." },
    { title: "Managed security patching", text: "We maintain an asset inventory, schedule updates around operational needs, and track devices that miss patches. Servers and business-critical applications need planned maintenance and vendor coordination; an update policy should account for what must stay available during patient hours, harvest, or a restaurant shift." },
    { title: "Security awareness training", text: "Training focuses on the decisions staff actually face: unexpected payment requests, suspicious links, shared credentials, and reporting a possible incident. We help set a straightforward reporting path so employees can ask for help early, without needing to diagnose the threat themselves." },
    { title: "Insurer & HIPAA documentation", text: "We help assemble evidence of implemented controls, device coverage, MFA, patching, and backup arrangements for insurer questionnaires or medical-practice reviews. We distinguish what is deployed from what is planned. This supports your advisers and risk decisions; it is not a certification, legal opinion, or guarantee of coverage." },
    { title: "Recovery planning & incident coordination", text: "A practical response plan identifies contacts, priorities, and recovery steps before an outage. We review backup coverage, test restores, and coordinate with application vendors and your designated advisers when incidents occur. Recovery objectives are agreed against the systems you have, not advertised as a universal promise." },
  ],
  localTitle: "One engineering team for protection and productivity.",
  localText: [
    "For a SLO legal office, security changes must preserve access to case documents. For a medical practice near French Hospital or Sierra Vista, they must fit clinical workflows and the practice's privacy responsibilities. In wine country and coastal hospitality, seasonal accounts and shared front-desk devices need deliberate access rules.",
    "Our Atascadero team can connect remote investigation with local hands-on support. North County receives same-hour on-site response; San Luis Obispo and the Five Cities are typically same-day, with weekly scheduled visits to SLO. We plan changes with your staff so stronger security does not become a daily obstacle.",
  ],
  faqs: [
    { q: "Is cybersecurity included in managed IT services?", a: "Managed IT includes security work, with the specific controls, device coverage, training, and response responsibilities defined in your agreement. We review your environment to identify any additional needs rather than describe every security product as automatically included." },
    { q: "Is there 24/7 security monitoring?", a: "Our managed EDR is backed by a 24/7/365 SOC partner, and 24/7 SOC coverage is also available for remote monitoring (RMM). Which devices and systems are covered is defined in your agreement." },
    { q: "Can you help with our cyber insurance questionnaire?", a: "Yes. We document the controls actually implemented and help identify evidence or gaps. Your broker and insurer determine policy requirements and coverage; we do not promise that a particular tool or configuration guarantees acceptance." },
    { q: "Do you support HIPAA-related work for medical practices?", a: "We help practices with technical safeguards such as access controls, patching, backups, and supporting documentation. The practice remains responsible for its broader HIPAA program, policies, training, and advice from qualified professionals." },
    { q: "How does Microsoft 365 security fit into this?", a: "Microsoft 365 account permissions, MFA, mail rules, and administrator access are reviewed alongside endpoint and network protection. Keeping tenant administration connected to security makes it easier to spot gaps when employees join or leave.", to: "/microsoft-365", linkLabel: "Explore Microsoft 365 management" },
    { q: "Can you guarantee we will never have a security incident?", a: "No. Security controls reduce risk but cannot eliminate it. We focus on maintained protection, useful alert handling, documented responsibilities, and tested recovery so your business is better prepared." },
  ],
};

export const Route = createFileRoute("/cybersecurity")({
  head: () => buildSeo({ title: "Cybersecurity Services in San Luis Obispo County", description, path: "/cybersecurity", jsonLd: [serviceJsonLd("Business cybersecurity services", "/cybersecurity", description), faqJsonLd(data.faqs)] }),
  component: () => <ServiceDetailPage data={data} />,
});