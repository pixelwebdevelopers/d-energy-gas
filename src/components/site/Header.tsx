import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "@/assets/dgas-logo.png";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/leadership", label: "Leadership" },
  { to: "/infrastructure", label: "Infrastructure" },
  { to: "/safety", label: "Safety" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/projects", label: "Projects" },
  { to: "/careers", label: "Careers" },
] as const;

export function Header({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !overHero;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-none md:transition-all md:duration-300",
          solid
            ? "border-b border-border/70 bg-background shadow-[0_1px_20px_-12px_rgba(15,30,70,0.45)]"
            : "border-b border-white/10 bg-transparent",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link to="/" className="flex shrink-0 items-center" aria-label="D-GAS Energy home">
            <img
              src={logo}
              alt="D-Energy Gas — Data Energy (Private) Limited"
              width={200}
              height={58}
              className={cn(
                "h-8 w-auto transition-all lg:h-10",
                solid ? "" : "brightness-0 invert",
              )}
            />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  solid
                    ? "text-foreground/75 hover:text-primary"
                    : "text-white/80 hover:text-white",
                  "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 data-[status=active]:after:scale-x-100",
                  solid ? "data-[status=active]:text-primary" : "data-[status=active]:text-white",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="group hidden items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 sm:inline-flex"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-md border transition-colors xl:hidden",
                solid ? "border-border text-foreground" : "border-white/25 text-white",
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Sidebar Drawer ── */}
      {/* Backdrop overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-[#070F24]/60 backdrop-blur-sm transition-opacity duration-300 xl:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-[70] flex w-full max-w-[300px] flex-col bg-background shadow-2xl transition-transform duration-300 ease-out xl:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-border/60 px-5">
          <Link to="/" onClick={() => setOpen(false)} className="flex items-center">
            <img src={logo} alt="D-Energy Gas" width={140} className="h-7 w-auto" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Links Area */}
        <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Mobile Navigation Links">
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  className="flex rounded-lg px-4 py-3.5 text-base font-semibold text-foreground/85 transition-colors hover:bg-secondary hover:text-primary data-[status=active]:bg-primary/8 data-[status=active]:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Footer */}
        <div className="border-t border-border/60 p-5">
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="group flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3.5 text-base font-semibold text-accent-foreground shadow-[0_4px_12px_rgba(220,38,38,0.2)] transition-all hover:brightness-110"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </>
  );
}
