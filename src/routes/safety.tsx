import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SafetySection } from "@/components/site/sections";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionLabel } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { ClipboardCheck, Flame, Radio, GraduationCap, FileCheck2, Wrench } from "lucide-react";

const PILLARS = [
  {
    icon: Flame,
    title: "Fire Protection",
    text: "Fire detection and suppression systems planned across storage and bottling areas.",
  },
  {
    icon: Radio,
    title: "Gas Detection",
    text: "Monitoring and alarm systems designed to identify leaks early and trigger response.",
  },
  {
    icon: ClipboardCheck,
    title: "Standard Procedures",
    text: "Documented operating procedures governing receipt, storage, filling and dispatch.",
  },
  {
    icon: GraduationCap,
    title: "Training",
    text: "Structured training so every team member understands safe handling and emergency roles.",
  },
  {
    icon: FileCheck2,
    title: "Quality Assurance",
    text: "Cylinder inspection, leak testing and weight verification before any product leaves site.",
  },
  {
    icon: Wrench,
    title: "Preventive Maintenance",
    text: "Planned inspection and maintenance regimes to keep equipment within safe operating limits.",
  },
];

const COMMITMENTS = [
  "Safety is never traded against speed or cost.",
  "Compliance with applicable Pakistani regulations and LPG industry standards.",
  "Continuous improvement driven by inspection findings and incident learning.",
  "Clear emergency response planning coordinated with local authorities.",
];

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "Safety & Quality | D-GAS Energy" },
      {
        name: "description",
        content:
          "Safety and quality at D-GAS Energy: fire protection, gas detection, documented procedures, training and preventive maintenance.",
      },
      { property: "og:title", content: "Safety & Quality | D-GAS Energy" },
      {
        property: "og:description",
        content:
          "How D-GAS Energy embeds safety and quality into LPG storage and bottling operations.",
      },
    ],
  }),
  component: SafetyPage,
});

function SafetyPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety & Quality"
        title="Safety Is the Design, Not the Disclaimer"
        description="Safety and quality are built into our infrastructure, our procedures and our decision-making — from the first drawing to every cylinder dispatched."
      />
      <SafetySection />

      <section className="section">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <SectionLabel index="02">Safety Framework</SectionLabel>
            <SectionHeading>Six Pillars of Safe Operation</SectionHeading>
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 70} className="card-premium group p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-navy">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionLabel index="03">Our Commitments</SectionLabel>
            <SectionHeading>Non-Negotiables</SectionHeading>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-5">
              {COMMITMENTS.map((c) => (
                <li key={c} className="flex gap-4 border-b border-border pb-5 last:border-0">
                  <span className="mt-2 h-1.5 w-6 shrink-0 bg-accent" />
                  <p className="text-base leading-relaxed text-muted-foreground">{c}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Questions About Our Standards?"
        description="We welcome enquiries from regulators, partners and customers about our safety and quality approach."
      />
    </>
  );
}
