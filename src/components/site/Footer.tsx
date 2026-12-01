import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import logoWordmark from "@/assets/logo-wordmark.png";
import logoIcon from "@/assets/logo-icon.png";
import callTextIcon from "@/assets/call-text-icon.png";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      {/* Decorative hex icons scattered through the footer */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          src={logoIcon}
          alt=""
          className="absolute -left-16 -top-10 h-72 w-72 opacity-[0.13] invert"
        />
        <img
          src={logoIcon}
          alt=""
          className="absolute right-[8%] top-1/3 h-40 w-40 opacity-10 invert -rotate-12"
        />
        <img
          src={logoIcon}
          alt=""
          className="absolute -bottom-16 left-1/3 h-96 w-96 opacity-[0.08] invert rotate-12"
        />
        <img
          src={logoIcon}
          alt=""
          className="absolute -right-10 -bottom-10 h-56 w-56 opacity-[0.135] invert"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="Digital Solution — home" className="inline-block">
              <img
                src={logoWordmark}
                alt="Digital Solution"
                className="h-7 w-auto invert"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Trusted IT partner for businesses across San Luis Obispo County since 2015.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Services</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li><Link to="/managed-it-services" className="hover:text-white">Managed IT</Link></li>
              <li><Link to="/cybersecurity" className="hover:text-white">Cybersecurity</Link></li>
              <li><Link to="/microsoft-365" className="hover:text-white">Cloud & Microsoft 365</Link></li>
              <li><Link to="/managed-backup" className="hover:text-white">Backup & Disaster Recovery</Link></li>
              <li><Link to="/business-voip" className="hover:text-white">Business VoIP</Link></li>
              <li><Link to="/ai-solutions" className="hover:text-white">AI Solutions</Link></li>
              <li><Link to="/website-design" className="hover:text-white">Website Design</Link></li>
              <li><Link to="/network-cabling" className="hover:text-white">Network Cabling</Link></li>
              <li><Link to="/hardware-procurement" className="hover:text-white">Hardware Procurement</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Company</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-white">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-white">Terms</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Get in touch</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0" />8am to 5pm Monday - Friday </li>
              <li className="flex items-start gap-2"><img src={callTextIcon} alt="Call or text" className="mt-0.5 h-5 w-5 shrink-0 brightness-0 invert opacity-60" /><a href="tel:+18054664722" className="hover:text-white">805-466-4722</a></li>
              <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" /><a href="mailto:hello@digitalsolution.com" className="break-all hover:text-white">hello@digitalsolution.com</a></li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /><span>7700 Santa Ynez Ave{" "}<br />Atascadero, CA 93422</span></li>
              
            </ul>
          </div>
        </div>
        {/* City row — local SEO + trust signal */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">
            Proudly serving San Luis Obispo County
          </div>
          <nav
            aria-label="Service area"
            className="mt-4 flex flex-wrap items-center gap-x-1 gap-y-2 text-xs uppercase tracking-[0.18em] text-white/55"
          >
            {([
              { label: "Atascadero", to: "/locations/atascadero" },
              { label: "Templeton", to: "/locations/templeton" },
              { label: "Paso Robles", to: "/locations/paso-robles" },
              { label: "Santa Margarita" },
              { label: "San Luis Obispo", to: "/locations/san-luis-obispo" },
              { label: "Morro Bay", to: "/locations/morro-bay" },
              { label: "Cayucos", to: "/locations/cayucos" },
              { label: "Avila Beach", to: "/locations/avila-beach" },
              { label: "Shell Beach", to: "/locations/arroyo-grande" },
              { label: "Pismo Beach", to: "/locations/arroyo-grande" },
              { label: "Grover Beach", to: "/locations/arroyo-grande" },
              { label: "Oceano", to: "/locations/arroyo-grande" },
              { label: "Arroyo Grande", to: "/locations/arroyo-grande" },
              { label: "Nipomo", to: "/locations/nipomo" },
            ] as const).map((c, i, arr) => (
              <span key={c.label} className="flex items-center gap-1">
                {"to" in c ? (
                  <Link to={c.to} className="transition hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white/35">{c.label}</span>
                )}
                {i < arr.length - 1 && <span className="text-white/25">·</span>}
              </span>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Central Coast Digital Solution, LLC. All rights reserved.</p>
          <p>Atascadero · California</p>
        </div>
      </div>
    </footer>
  );
}
