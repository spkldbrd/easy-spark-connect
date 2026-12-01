import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone, Check } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { CinematicCTA } from "@/components/site/PageHero";
import { buildSeo } from "@/lib/seo";
import { businessJsonLd } from "@/lib/local-seo";

const TITLE = "Managed IT Services for SLO County Businesses";
const DESCRIPTION =
  "IT for Central Coast small and mid-sized businesses, from a handful of users to a few hundred. Local managed IT, cybersecurity, and cloud support.";

const pillars: { label: string; desc: string; id?: string; to?: "/cybersecurity" | "/microsoft-365" | "/managed-backup" }[] = [
  {
    label: "Helpdesk & user support",
    id: "helpdesk",
    desc: "Unlimited remote support with a real engineer on the phone, plus on-site visits when a screen-share won't cut it. No ticket queue purgatory.",
  },
  {
    label: "Cybersecurity & compliance",
    to: "/cybersecurity" as const,
    desc: "Managed EDR, email security, MFA, patching, and security awareness training — with the documentation your insurer, HIPAA auditor, or client questionnaire asks for.",
  },
  {
    label: "Cloud & Microsoft 365",
    to: "/microsoft-365" as const,
    desc: "Microsoft 365 and Google Workspace administration, migrations, licensing cleanup, SharePoint structure, and identity management.",
  },
  {
    label: "Network & server management",
    id: "network",
    desc: "Firewalls, switching, business WiFi, VPN, on-prem and virtual servers — monitored 24/7 and patched on a schedule you approve.",
  },
  {
    label: "Backup & disaster recovery",
    to: "/managed-backup" as const,
    desc: "Tested, versioned backups of servers, workstations, and cloud data — with a written recovery plan, not a hope and a USB drive.",
  },
  {
    label: "vCIO & IT strategy",
    id: "vcio",
    desc: "Twice-yearly roadmap reviews, budgeting, and hardware lifecycle planning so your technology spend stops being a surprise.",
  },
];

const included = [
  "24/7 monitoring and alerting",
  "Managed security patching",
  "Managed antivirus / EDR",
  "Unlimited remote helpdesk",
  "On-site response, same hour in North County",
  "Vendor management (ISP, phones, line-of-business apps)",
  "Monthly reporting and asset inventory",
  "Flat per-user, per-device pricing",
];

const cities = [
  {
    to: "/locations/atascadero" as const,
    name: "Atascadero",
    blurb: "Headquartered here. On-site in 10 minutes.",
  },
  {
    to: "/locations/paso-robles" as const,
    name: "Paso Robles",
    blurb: "Wineries, hospitality, and professional offices.",
  },
  {
    to: "/locations/san-luis-obispo" as const,
    name: "San Luis Obispo",
    blurb: "Downtown, the medical corridor, and Cal Poly.",
  },
  {
    to: "/locations/arroyo-grande" as const,
    name: "Arroyo Grande",
    blurb: "Village businesses, agriculture, and the Five Cities' coastal retail and hospitality — typically same-day on-site.",
  },
  {
    to: "/locations/templeton" as const,
    name: "Templeton",
    blurb: "Medical offices and clinics near the Las Tablas Road corridor, plus Main Street businesses — typically within the hour.",
  },
  {
    to: "/locations/santa-margarita" as const,
    name: "Santa Margarita",
    blurb: "Local shops, contractors, ranch offices, and small teams — remote and on-site support from nearby Atascadero.",
  },
  {
    to: "/locations/morro-bay" as const,
    name: "Morro Bay",
    blurb: "Harbor and Embarcadero businesses, plus Los Osos and Baywood offices — typically same-day on-site.",
  },
  {
    to: "/locations/nipomo" as const,
    name: "Nipomo",
    blurb: "South County agriculture, ranching, and professional offices — typically same-day on-site.",
  },
  {
    to: "/locations/cayucos" as const,
    name: "Cayucos",
    blurb: "Ocean Avenue shops, restaurants, and inns on Highway 1 — typically same-day on-site.",
  },
  {
    to: "/locations/avila-beach" as const,
    name: "Avila Beach",
    blurb: "Front Street, the promenade, and Port San Luis businesses — typically same-day on-site.",
  },
];

const faqs = [
  {
    q: "How much do managed IT services cost?",
    a: "Most SLO County businesses land between $125 and $225 per user per month depending on server count, cloud footprint, and security requirements. Managed Basic starts at a $250/month minimum. For a figure based on your own environment, contact us for a quote after a short network audit.",
  },
  {
    q: "What is included in managed IT services?",
    a: "Our agreements include 24/7 monitoring, managed security patching, managed EDR, unlimited remote helpdesk, on-site support, backup and disaster recovery, Microsoft 365 or Google Workspace administration, vendor management, and twice-yearly IT strategy reviews.",
  },
  {
    q: "Do you offer IT support for small businesses?",
    a: "IT for Central Coast small and mid-sized businesses, from a handful of users to a few hundred. Very small teams (1–4 users) use our Managed Micro plan; managed IT agreements are tailored to your environment, security requirements, and support needs.",
  },
  {
    q: "How fast do you respond?",
    a: "Remote support usually starts within minutes. For Atascadero and Paso Robles, an engineer is typically on site within the hour; San Luis Obispo is same-day, with weekly scheduled visits.",
  },
  {
    q: "Do we have to replace our current IT provider all at once?",
    a: "No. We plan a documented transition: audit, documentation handoff, agent deployment, then cutover. Timing depends on your environment and vendor access; we agree a schedule before changes begin.",
  },
  {
    q: "Is Microsoft 365 administration included?",
    a: "Microsoft 365 administration is part of our managed IT work: account lifecycle, licensing review, Exchange, SharePoint, and identity settings. Your agreement confirms the administration scope, backup coverage, and any separate Microsoft licensing costs.",
    to: "/microsoft-365" as const,
  },
  {
    q: "Does managed IT include cybersecurity?",
    a: "Security is maintained alongside your devices and network, including agreed EDR, email protection, MFA, managed patching, and training. We document the controls in your plan and review any insurer or medical-practice requirements rather than assume every business needs the same package.",
    to: "/cybersecurity" as const,
  },
];

export const Route = createFileRoute("/managed-it-services")({
  head: () =>
    buildSeo({
      title: TITLE,
      description: DESCRIPTION,
      path: "/managed-it-services",
      image: "https://digitalsolution.com/og-image.jpg",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Managed IT Services",
          name: "Managed IT Services — Digital Solution",
          description: DESCRIPTION,
          url: "https://digitalsolution.com/managed-it-services",
          provider: businessJsonLd(),
          areaServed: [
            { "@type": "City", name: "Atascadero" },
            { "@type": "City", name: "Paso Robles" },
            { "@type": "City", name: "San Luis Obispo" },
            { "@type": "City", name: "Arroyo Grande" },
            { "@type": "City", name: "Templeton" },
            { "@type": "City", name: "Santa Margarita" },
            { "@type": "City", name: "Morro Bay" },
            { "@type": "City", name: "Nipomo" },
            { "@type": "City", name: "Cayucos" },
            { "@type": "City", name: "Avila Beach" },
            { "@type": "AdministrativeArea", name: "San Luis Obispo County" },
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Managed IT Service Plans",
            itemListElement: pillars.map((p) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: p.label, description: p.desc },
            })),
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    }),
  component: ManagedItServicesPage,
});

function ManagedItServicesPage() {
  return (
    <SiteShell overDark>
      {/* Hero */}
      <section className="relative -mt-[72px] overflow-hidden bg-[#0a0a0c] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at 80% 20%, rgba(43,179,192,0.18), transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(255,170,90,0.12), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 lg:pt-40">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
            San Luis Obispo County · Since 2015
          </span>
          <h1 className="mt-8 max-w-5xl font-display text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[0.94] tracking-[-0.05em]">
            Managed IT services{" "}
            <br />
            <span className="text-white/55">for businesses that</span>{" "}
            <span className="italic text-cyan">can't afford downtime.</span>
          </h1>
          <p className="mt-10 max-w-3xl text-lg text-white/75 sm:text-xl">
            One flat monthly rate covers your helpdesk, cybersecurity, cloud,
            backups, and IT strategy. Real engineers on the Central Coast — not
            a call center, not a rotating cast of technicians.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-cyan"
            >
              Get a quote
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:+18054664722"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-white"
            >
              <Phone className="h-4 w-4" />
              805-466-4722
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="font-display text-3xl font-semibold tracking-normal sm:text-4xl">Why a local SLO County MSP?</h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>Our North County headquarters is at 7700 Santa Ynez Ave in Atascadero. That puts the engineers who answer your helpdesk calls close to your actual office: same-hour on-site in Atascadero, Paso Robles, and Templeton; same-day support in San Luis Obispo, with weekly scheduled SLO visits. South County and the Five Cities are typically same-day, not our North County hour-based service area.</p>
            <p>Local support matters when a problem cannot be resolved remotely: a failed switch in a medical office, WiFi coverage in a historic storefront, or a workstation that must be replaced before a client meeting. We can coordinate building access and application vendors with the same team that knows your network.</p>
            <p>Professional services and medical teams need controlled access to client and patient records. Wineries need seasonal account management and dependable tasting-room systems. Hospitality businesses need guest connectivity kept separate from office operations. We build the managed IT plan around those working patterns rather than treat every SLO County business as an interchangeable office.</p>
            <p>IT for Central Coast small and mid-sized businesses, from a handful of users to a few hundred. Managed IT agreements are scoped to your environment and support needs.</p>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            What managed IT covers
          </span>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Your entire IT department, on a flat rate.
          </h2>
          <div className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.label} id={p.id} className="scroll-mt-24 border-t border-border pt-6">
                <div className="font-display text-3xl font-semibold tracking-tight text-brand">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em]">
                  {p.to ? <Link to={p.to} className="underline decoration-brand/40 underline-offset-4 hover:text-brand">{p.label}</Link> : p.id ? <Link to="/managed-it-services" hash={p.id} className="underline decoration-brand/40 underline-offset-4 hover:text-brand">{p.label}</Link> : p.label}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Backup */}
      <section className="border-t border-border bg-background py-20">
        <div className="mx-auto max-w-5xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Backup & disaster recovery</span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Backups you have actually restored from.</h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>Backup and disaster recovery is included in our managed IT agreements. We keep tested, versioned backups of your servers, workstations, and cloud data, and we write down a recovery plan so everyone knows what gets restored, in what order, when something fails.</p>
            <p>Microsoft 365 retention and recycle bins are useful, but they are not a substitute for a reviewed backup plan. We scope coverage for Exchange, OneDrive, and SharePoint and test restores rather than assume the data is safe.</p>
          </div>
          <Link to="/managed-backup" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4">
            See managed backup <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Related services */}
      <section id="related-services" className="scroll-mt-24 border-t border-border bg-background py-20">
        <div className="mx-auto max-w-5xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Related services</span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Every service we offer.</h2>
          <nav aria-label="Related services" className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            {([
              { to: "/cybersecurity", label: "Cybersecurity" },
              { to: "/microsoft-365", label: "Microsoft 365 & cloud" },
              { to: "/managed-backup", label: "Managed backup" },
              { to: "/ai-solutions", label: "AI solutions" },
              { to: "/website-design", label: "Website design & development" },
              { to: "/network-cabling", label: "Network cabling" },
              { to: "/hardware-procurement", label: "Hardware procurement" },
              { to: "/business-voip", label: "Business VoIP" },
            ] as const).map((l) => <Link key={l.to} to={l.to} className="font-medium text-brand underline underline-offset-4">{l.label}</Link>)}
          </nav>
        </div>
      </section>

      {/* Included checklist */}
      <section className="border-y border-border bg-surface py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Included in every agreement.
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-foreground">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cities */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Where we work.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            We serve businesses throughout San Luis Obispo County, with the
            fastest on-site response in North County.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="group rounded-2xl border border-border bg-card p-6 transition hover:border-brand"
              >
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                  Managed IT services in {c.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  View {c.name}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border bg-surface py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Common questions.
          </h2>
          <dl className="mt-12 divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <div key={f.q} className="py-7">
                <dt className="font-display text-lg font-semibold tracking-tight text-foreground">
                  {f.q}
                </dt>
                <dd className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {f.a}
                  {f.to && <> <Link to={f.to} className="text-brand underline underline-offset-4">Learn more</Link>.</>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CinematicCTA
        title="Let's talk about your IT."
        subtitle="A short call, a quick audit of what you're running, and a straight answer on what it costs."
        ctaLabel="Get in touch"
      />
    </SiteShell>
  );
}
