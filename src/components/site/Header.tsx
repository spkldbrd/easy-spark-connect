import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import logoWordmark from "@/assets/logo-wordmark.png";
import logoIcon from "@/assets/logo-icon.png";

const nav = [
  { to: "/ai-solutions", label: "AI Solutions" },
  { to: "/about", label: "Our Story" },
] as const;


type ServiceItem = {
  label: string;
  to:
    | "/managed-it-services"
    | "/cybersecurity"
    | "/microsoft-365"
    | "/managed-backup"
    | "/business-voip"
    | "/ai-solutions"
    | "/website-design"
    | "/network-cabling"
    | "/hardware-procurement";
  hash?: string;
};

export const serviceMenu: ServiceItem[] = [
  { label: "Managed IT", to: "/managed-it-services" },
  { label: "Cybersecurity", to: "/cybersecurity" },
  { label: "Microsoft 365 & Cloud", to: "/microsoft-365" },
  { label: "Managed Backup", to: "/managed-backup" },
  { label: "Business VoIP", to: "/business-voip" },
  { label: "AI Solutions", to: "/ai-solutions" },
  { label: "Website Design", to: "/website-design" },
  { label: "Network Cabling", to: "/network-cabling" },
  { label: "Hardware Procurement", to: "/hardware-procurement" },
  { label: "Helpdesk", to: "/managed-it-services", hash: "helpdesk" },
  { label: "Network & server", to: "/managed-it-services", hash: "network" },
  { label: "vCIO", to: "/managed-it-services", hash: "vcio" },
  { label: "All services", to: "/managed-it-services", hash: "related-services" },
];

function ServicesDropdown({ transparent }: { transparent: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const items = () =>
    Array.from(wrapRef.current?.querySelectorAll<HTMLAnchorElement>("[data-menu-item]") ?? []);

  const focusItem = (i: number) => {
    const list = items();
    if (!list.length) return;
    list[(i + list.length) % list.length]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    const list = items();
    const idx = list.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        requestAnimationFrame(() => focusItem(0));
      } else focusItem(idx + 1);
    } else if (e.key === "ArrowUp" && open) {
      e.preventDefault();
      focusItem(idx < 0 ? -1 : idx - 1);
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      focusItem(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      focusItem(-1);
    }
  };

  const primary = serviceMenu.slice(0, 9);
  const secondary = serviceMenu.slice(9);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => {
        window.clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        closeTimer.current = window.setTimeout(() => setOpen(false), 150);
      }}
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
          transparent
            ? open ? "text-white" : "text-white/70 hover:text-white"
            : open ? "text-foreground" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        IT Services
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-2">
          <div
            id="services-menu"
            aria-label="IT Services"
            className="w-[34rem] rounded-2xl border border-border bg-background p-3 text-foreground shadow-soft"
          >
            <ul className="grid grid-cols-2 gap-1">
              {primary.map((item) => (
                <li key={item.label}>
                  <Link
                    data-menu-item
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground transition hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-2 border-t border-border pt-2">
              <span className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Inside managed IT
              </span>
              <ul className="mt-1 grid grid-cols-2 gap-1">
                {secondary.map((item) => (
                  <li key={item.label}>
                    <Link
                      data-menu-item
                      to={item.to}
                      hash={item.hash}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground focus-visible:bg-secondary focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const PHONE_DISPLAY = "805-466-4722";
const PHONE_HREF = "tel:+18054664722";

export function Header({ overDark = false }: { overDark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent over a dark hero only while at the top of the page.
  const transparent = overDark && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        transparent
          ? "bg-transparent text-white"
          : "border-b border-border/60 bg-background/80 text-foreground backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Digital Solution — home">
          {transparent ? (
            // White wordmark over the dark hero (invert the black logo)
            <img
              src={logoWordmark}
              alt="Digital Solution"
              className="h-8 w-auto invert brightness-0 contrast-100"
              style={{ filter: "invert(1) brightness(2)" }}
            />
          ) : (
            <img src={logoWordmark} alt="Digital Solution" className="h-8 w-auto" />
          )}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <ServicesDropdown transparent={transparent} />
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                transparent
                  ? "text-white/70 hover:text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              activeProps={{
                className: transparent ? "text-white" : "text-foreground",
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PHONE_HREF}
            className={`text-sm font-medium transition-colors ${
              transparent
                ? "text-white/80 hover:text-white"
                : "text-foreground/80 hover:text-foreground"
            }`}
          >
            {PHONE_DISPLAY}
          </a>
          <Link
            to="/contact"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              transparent
                ? "bg-white text-ink hover:bg-cyan"
                : "bg-foreground text-background hover:bg-brand"
            }`}
          >
            Talk to us
          </Link>
        </div>

        <button
          className={`lg:hidden ${transparent ? "text-white" : "text-foreground"}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background text-foreground lg:hidden">
          <nav className="flex flex-col p-4">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="mobile-services"
              onClick={() => setServicesOpen((o) => !o)}
              className="flex items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium hover:bg-secondary"
            >
              IT Services
              <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {servicesOpen && (
              <ul id="mobile-services" className="mb-1 ml-4 flex flex-col border-l border-border pl-2">
                {serviceMenu.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      hash={item.hash}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-4 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <a
              href={PHONE_HREF}
              className="rounded-lg px-4 py-3 text-sm font-medium hover:bg-secondary"
            >
              {PHONE_DISPLAY}
            </a>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-foreground px-5 py-3 text-center text-sm font-semibold text-background"
            >
              Talk to us
            </Link>
          </nav>
        </div>
      )}
      <img src={logoIcon} alt="" aria-hidden className="hidden" />
    </header>
  );
}
