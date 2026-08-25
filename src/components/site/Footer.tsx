import { Link } from "@tanstack/react-router";
import { MapPin, Mail, Phone, Factory } from "lucide-react";
import logo from "@/assets/dgas-logo.png";
import pixelLogo from "@/assets/pixel-logo.png";

const primary = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/leadership", label: "Leadership" },
  { to: "/infrastructure", label: "Infrastructure" },
  { to: "/safety", label: "Safety & Quality" },
] as const;

const secondary = [
  { to: "/sustainability", label: "Sustainability" },
  { to: "/projects", label: "Projects" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="surface-navy relative overflow-hidden">
      <div className="grid-pattern absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="container-x relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <img
              src={logo}
              alt="D-Energy Gas"
              width={220}
              height={64}
              loading="lazy"
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              Powering Progress Through Reliable Energy.
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Data Energy (Private) Limited — developing modern LPG storage and bottling
              infrastructure in Sindh, Pakistan.
            </p>
          </div>

          <nav aria-label="Footer primary">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Company
            </h2>
            <ul className="mt-5 space-y-3">
              {primary.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer secondary">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {secondary.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  <strong>Office:</strong> C.S No: 1466/2-B 1st floor Akbar Shopping centre, Resham
                  Gali Larkana.
                </span>
              </li>
              <li className="flex gap-3">
                <Factory className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  <strong>Plant:</strong> Deh Bunguldero, N55 Larkana Ratodero Road indus Highway
                  Larkana.
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>info@denergygas.com</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>+92 123 456789</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p>© 2026 Data Energy (Private) Limited. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-white">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <a
            href="https://pixelwebdevelopers.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/60 transition-colors hover:text-white"
          >
            <span>Developed by</span>
            <span style={{ color: "#FF6600" }} className="font-semibold">
              Pixel Web Developers
            </span>
            <img
              src={pixelLogo}
              alt="Pixel Web Developers"
              width={20}
              height={20}
              className="h-5 w-5 object-contain"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
