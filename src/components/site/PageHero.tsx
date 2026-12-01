import type { ReactNode } from "react";
import heroOrb from "@/assets/hero-orb.jpg";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  meta,
  videoSrc,
  imageSrc,
  imageAlt = "",
  ctaLabel,
  ctaTo,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Optional hairline detail row (4 short labels) */
  meta?: string[];
  /** Optional background video — plays once then freezes on last frame */
  videoSrc?: string;
  /** Optional background image override (defaults to heroOrb) */
  imageSrc?: string;
  /** Description for meaningful imagery; leave empty for decorative backgrounds. */
  imageAlt?: string;
  /** Optional CTA button rendered under the subtitle */
  ctaLabel?: string;
  ctaTo?: string;
}) {
  return (
    <section className="relative -mt-[72px] overflow-hidden bg-black text-white">
      {videoSrc ? (
        <video
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          poster={heroOrb}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
        />
      ) : imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          className="pointer-events-none absolute inset-y-0 right-0 left-[30%] h-full w-[70%] object-cover object-top"
        />
      ) : (
        <img
          src={heroOrb}
          alt=""
          width={1920}
          height={1280}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
        />
      )}
      {imageSrc ? (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,_black_0%,_black_22%,_rgba(0,0,0,0.92)_30%,_rgba(0,0,0,0.55)_42%,_transparent_65%)]" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" aria-hidden />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" aria-hidden />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.55)_70%,_#000_100%)]" aria-hidden />
        </>
      )}

      <div className="relative mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-end px-6 pb-20 pt-40">
        <div className="max-w-4xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
            {eyebrow}
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,6.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-7 max-w-2xl text-lg text-white/65 sm:text-xl">{subtitle}</p>
          )}
          {ctaLabel && (
            <a
              href={ctaTo ?? "/contact"}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-black transition hover:bg-cyan"
            >
              {ctaLabel}
              <span aria-hidden>→</span>
            </a>
          )}
        </div>

        {meta && meta.length > 0 && (
          <div className="mt-20 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.2em] text-white/40">
            {meta.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Reusable cinematic CTA used at the bottom of every subpage,
 * mirroring the homepage closer.
 */
export function CinematicCTA({
  title,
  subtitle,
  ctaLabel = "Talk to us",
  ctaTo = "/contact",
  imageSrc,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  ctaLabel?: string;
  ctaTo?: string;
  imageSrc?: string;
}) {
  const bg = imageSrc ?? heroOrb;
  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      {imageSrc && (
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 right-0 h-[34rem] w-[34rem] translate-x-1/4 rounded-full bg-[radial-gradient(circle,_rgba(56,189,248,0.35)_0%,_rgba(56,189,248,0.12)_40%,_transparent_70%)] blur-2xl sm:right-[max(0rem,calc((100vw-80rem)/2))]"
        />
      )}
      <img
        src={bg}
        alt=""
        width={1920}
        height={1280}
        loading="lazy"
        className={
          imageSrc
            ? "pointer-events-none absolute -bottom-8 right-6 h-[25rem] w-auto max-w-[44vw] object-contain object-right-bottom sm:right-[max(1.5rem,calc((100vw-80rem)/2))] sm:h-[30rem]"
            : "pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
        }
      />
      {imageSrc ? (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,_black_0%,_black_42%,_rgba(0,0,0,0.72)_54%,_rgba(0,0,0,0.18)_68%,_transparent_80%)]" aria-hidden />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
      )}
      <div className={imageSrc ? "relative mx-auto max-w-7xl px-6" : "relative mx-auto max-w-4xl px-6 text-center"}>
        <div className={imageSrc ? "max-w-2xl" : ""}>
          <h2 className="font-display text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
            {title}
          </h2>
          {subtitle && (
            <p className={imageSrc ? "mt-6 max-w-xl text-lg text-white/65" : "mx-auto mt-6 max-w-xl text-lg text-white/65"}>{subtitle}</p>
          )}
          <a
            href={ctaTo}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-black transition hover:bg-cyan"
          >
            {ctaLabel}
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
