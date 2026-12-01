import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero, CinematicCTA } from "@/components/site/PageHero";
import { FaqSection } from "@/components/site/ContentSections";
import { Button } from "@/components/ui/button";
import type { Faq } from "@/lib/local-seo";

export type ServiceDetailData = {
  title: string;
  subtitle: string;
  image: string;
  imageAlt?: string;
  meta: string[];
  introTitle: string;
  intro: string[];
  sections: { title: string; text: string }[];
  localTitle: string;
  localText: string[];
  faqs: Faq[];
};

export function ServiceDetailPage({ data }: { data: ServiceDetailData }) {
  return (
    <SiteShell overDark>
      <PageHero eyebrow="Digital Solution · San Luis Obispo County" title={data.title} subtitle={data.subtitle} imageSrc={data.image} imageAlt={data.imageAlt ?? ""} meta={data.meta} />
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-normal sm:text-4xl">{data.introTitle}</h2>
          <div className="mt-6 max-w-3xl space-y-5 leading-relaxed text-muted-foreground">{data.intro.map((p) => <p key={p}>{p}</p>)}</div>
          <Button asChild size="lg" className="mt-8 rounded-full bg-foreground text-background hover:bg-brand">
            <Link to="/contact" data-cta-label="Start a conversation">Start a conversation <span aria-hidden>→</span></Link>
          </Button>
          <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {data.sections.map((s, i) => <div key={s.title} className="border-t border-border pt-6">
              <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-xl font-semibold tracking-normal">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
            </div>)}
          </div>
        </div>
      </section>
      <section className="border-y border-border bg-surface py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-3xl font-semibold tracking-normal sm:text-4xl">{data.localTitle}</h2>
          <div className="mt-6 max-w-3xl space-y-5 leading-relaxed text-muted-foreground">{data.localText.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>
      <FaqSection faqs={data.faqs} />
      <CinematicCTA title="Talk to the engineers who run your IT." subtitle="Start with your current systems, your team's day-to-day needs, and a practical plan." ctaLabel="Get in touch" />
    </SiteShell>
  );
}