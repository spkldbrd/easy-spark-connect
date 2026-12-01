import type { ReactNode } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero } from "@/components/site/PageHero";

export function LegalPage({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <SiteShell overDark>
      <PageHero eyebrow="Digital Solution" title={title} subtitle={subtitle} meta={["California business", "Plain-language terms", "Website use", "Contact welcome"]} />
      <article className="mx-auto max-w-4xl px-6 py-20 leading-relaxed [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:tracking-normal [&_p]:mb-5 [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
        <div className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>These are standard website terms and notices. Central Coast Digital Solution, LLC can update them as our website, services, or applicable requirements change. These drafts do not replace a signed service agreement.</p>
          <address className="not-italic">Digital Solution · Central Coast Digital Solution, LLC{" "}<br />7700 Santa Ynez Ave, Atascadero, CA 93422{" "}<br /><a href="tel:+18054664722">805-466-4722</a> · <a href="mailto:hello@digitalsolution.com">hello@digitalsolution.com</a></address>
        </div>
      </article>
    </SiteShell>
  );
}