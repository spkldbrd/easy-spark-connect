import { Link } from "@tanstack/react-router";
import type { Faq } from "@/lib/local-seo";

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

