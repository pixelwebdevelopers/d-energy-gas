import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Factory, Truck, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

import slide1 from "@/assets/hero-slide-1.jpg";
import slide2 from "@/assets/hero-slide-2.jpg";
import slide3 from "@/assets/hero-slide-3.jpg";
import slide4 from "@/assets/hero-slide-4.jpg";

interface Slide {
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  description: string;
  icon: typeof ShieldCheck;
  badge: string;
}

const SLIDES: Slide[] = [
  {
    image: slide1,
    alt: "Modern LPG storage and bottling facility in Sindh, Pakistan with storage tanks and cylinder yard",
    eyebrow: "Data Energy (Private) Limited",
    headline: "Powering Progress Through",
    highlight: "Reliable Energy",
    description:
      "Developing modern LPG storage and bottling infrastructure in Larkana, Sindh — designed around safety, quality and dependable supply for Pakistan's growing energy needs.",
    icon: Factory,
    badge: "100 MT Designed Capacity",
  },
  {
    image: slide2,
    alt: "Pakistani workers loading LPG cylinders onto delivery trucks at a distribution depot",
    eyebrow: "Dependable LPG Supply",
    headline: "Reliable Fuel",
    highlight: "Distribution Network",
    description:
      "Building infrastructure for consistent, on-time LPG delivery to homes, businesses and industries across Sindh and beyond.",
    icon: Truck,
    badge: "Regional Distribution",
  },
  {
    image: slide3,
    alt: "Pakistani safety engineers inspecting pressure gauges at an LPG storage facility",
    eyebrow: "Safety & Quality First",
    headline: "Built on a Foundation",
    highlight: "of Safety",
    description:
      "Every system, procedure and decision is anchored in safety. Our infrastructure is being developed to the highest operational and safety standards.",
    icon: ShieldCheck,
    badge: "Zero Compromise on Safety",
  },
  {
    image: slide4,
    alt: "Aerial view of an organized LPG bottling plant and distribution compound in Pakistan",
    eyebrow: "Infrastructure for Pakistan",
    headline: "Energy Solutions for",
    highlight: "a Growing Nation",
    description:
      "From storage to bottling to dispatch — comprehensive LPG infrastructure serving commercial, industrial and residential energy needs across Pakistan.",
    icon: Flame,
    badge: "Larkana, Sindh",
  },
];

const INTERVAL = 7000;

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      setActive((index + SLIDES.length) % SLIDES.length);
    },
    [],
  );

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [active, paused]);

  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Hero carousel showcasing D-GAS Energy"
    >
      {/* ─── Slides (images) ─── */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="hero-slide"
          data-active={i === active}
          role="group"
          aria-roledescription="slide"
          aria-label={`Slide ${i + 1} of ${SLIDES.length}: ${slide.eyebrow}`}
          aria-hidden={i !== active}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            width={1920}
            height={1080}
            className="pointer-events-none select-none"
            loading={i === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      {/* ─── Dark overlay ─── */}
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-r from-[#070F24]/92 via-[#0B1A3B]/78 to-[#0B1A3B]/50"
        aria-hidden="true"
      />
      <div className="grid-pattern absolute inset-0 z-[2] opacity-[0.07]" aria-hidden="true" />

      {/* ─── Content ─── */}
      <div className="container-x relative z-10 pt-28 pb-32 lg:pt-36">
        <div className="max-w-3xl">
          {SLIDES.map((slide, i) => (
            <div
              key={i}
              className={cn("hero-content", i !== active && "pointer-events-none absolute inset-0")}
              data-active={i === active}
              style={{ position: i === active ? "relative" : "absolute" }}
            >
              {i === active && (
                <>
                  {/* Eyebrow */}
                  <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-light">
                    <span className="rule-accent" />
                    {slide.eyebrow}
                  </p>

                  {/* Headline */}
                  <h1 className="mt-7 font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-[3.75rem] xl:text-7xl">
                    {slide.headline}{" "}
                    <span className="bg-gradient-to-r from-[#DC2626] to-[#EF4444] bg-clip-text text-transparent">
                      {slide.highlight}
                    </span>
                  </h1>

                  {/* Description */}
                  <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70">
                    {slide.description}
                  </p>

                  {/* CTAs */}
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-7 py-4 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(220,38,38,0.35)] transition-all hover:bg-[#B91C1C] hover:shadow-[0_6px_24px_rgba(220,38,38,0.45)]"
                    >
                      Discover D-GAS Energy
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10"
                    >
                      Talk to Our Team
                    </Link>
                  </div>

                  {/* Badge */}
                  <div className="mt-12 flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white backdrop-blur-sm">
                      <slide.icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-white/60">{slide.badge}</span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ─── Navigation controls ─── */}
      <div className="absolute bottom-8 left-0 right-0 z-10 sm:bottom-10">
        <div className="container-x flex items-center gap-6">
          {/* Progress indicators */}
          <div className="flex flex-1 gap-2 max-w-xs">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                className="hero-progress flex-1 cursor-pointer"
                aria-label={`Go to slide ${i + 1}`}
              >
                <div
                  className="hero-progress-fill"
                  data-active={i === active}
                  key={`fill-${i}-${active}`}
                  style={i < active ? { width: "100%" } : i > active ? { width: "0%" } : undefined}
                />
              </button>
            ))}
          </div>

          {/* Slide counter */}
          <span className="hidden text-sm font-mono text-white/40 sm:block">
            {String(active + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
          </span>

          {/* Prev/Next */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/70 backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/70 backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── Bottom gradient fade ─── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[3] h-32 bg-gradient-to-t from-[#070F24] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
