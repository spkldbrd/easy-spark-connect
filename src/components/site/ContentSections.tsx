import { Link } from "@tanstack/react-router";
import type { Faq } from "@/lib/local-seo";

const serviceLinks = [
  { to: "/managed-it-services", label: "Managed IT services" },
  { to: "/cybersecurity", label: "Cybersecurity" },
  { to: "/microsoft-365", label: "Microsoft 365 management" },
] as const;
const cityLinks = [
  { to: "/locations/atascadero", label: "Atascadero" },
  { to: "/locations/paso-robles", label: "Paso Robles" },
  { to: "/locations/san-luis-obispo", label: "San Luis Obispo" },
  { to: "/locations/arroyo-grande", label: "Arroyo Grande & Five Cities" },
] as const;

export function FaqSection({ faqs, title = "Common questions." }: { faqs: Faq[]; title?: string }) {
  return (
    <section className="border-y border-border bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="font-display text-3xl font-semibold tracking-normal sm:text-4xl">{title}</h2>
        <dl className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <div key={f.q} className="py-7">
              <dt className="text-lg font-semibold tracking-normal">{f.q}</dt>
              <dd className="mt-3 leading-relaxed text-muted-foreground">
                {f.a}{f.to && <> <Link to={f.to} className="text-brand underline underline-offset-4">{f.linkLabel ?? "Learn more"}</Link>.</>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function RelatedLinks({ cityName }: { cityName?: string }) {
  return (
    <section className="border-t border-border bg-background py-16">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-semibold tracking-normal">Services across SLO County.</h2>
        <nav aria-label="Related services" className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
          {serviceLinks.map((s) => <Link key={s.to} to={s.to} className="font-medium text-brand underline underline-offset-4">{s.label}</Link>)}
        </nav>
        <nav aria-label="Nearby service areas" className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm">
          {cityLinks.filter((c) => c.label !== cityName && !(cityName === "Arroyo Grande" && c.to === "/locations/arroyo-grande")).map((c) => <Link key={c.to} to={c.to} className="text-muted-foreground underline underline-offset-4 hover:text-brand">{c.label}</Link>)}
        </nav>
      </div>
    </section>
  );
}