import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Factory } from "lucide-react";
import heroImg from "@/assets/hero-facility.jpg";
import {
  StatsBand,
  AboutSection,
  WhySection,
  InfrastructureSection,
  SafetySection,
  LeadershipSection,
  SustainabilitySection,
  ProjectHighlight,
} from "@/components/site/sections";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "D-GAS Energy | Powering Progress Through Reliable Energy" },
      {
        name: "description",
        content:
          "Data Energy (Private) Limited is developing a modern 100 MT LPG storage and bottling plant in Larkana, Sindh — built on safety, quality and operational excellence.",
      },
      { property: "og:title", content: "D-GAS Energy | Powering Progress Through Reliable Energy" },
      {
        property: "og:description",
        content:
          "Modern LPG storage and bottling infrastructure for Pakistan, developed with safety and operational discipline at its core.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="surface-navy relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-32 lg:pt-36">
        <img
          src={heroImg}
          alt="Modern LPG storage and bottling facility at dusk"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[var(--gradient-navy)] opacity-85" aria-hidden="true" />
        <div className="grid-pattern absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="container-x relative">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-light">
              <span className="rule-accent" />
              Data Energy (Private) Limited
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Powering Progress Through{" "}
              <span className="bg-gradient-to-r from-accent to-brand-light bg-clip-text text-transparent">
                Reliable Energy
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75">
              We are developing modern LPG storage and bottling infrastructure in Larkana, Sindh — designed around
              safety, quality and dependable supply for Pakistan's growing energy needs.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-7 py-4 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
              >
                Discover D-GAS Energy
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Talk to Our Team
              </Link>
            </div>
            <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm text-white/65">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" /> Safety-first operations
              </li>
              <li className="flex items-center gap-2">
                <Factory className="h-4 w-4 text-accent" /> 100 MT designed capacity
              </li>
            </ul>
          </div>
        </div>
      </section>

      <StatsBand />
      <AboutSection />
      <WhySection />
      <InfrastructureSection />
      <SafetySection />
      <ProjectHighlight />
      <SustainabilitySection />
      <LeadershipSection />
      <CtaBand />
    </>
  );
}
