import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { InfrastructureSection } from "@/components/site/sections";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionLabel } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import infraImg from "@/assets/infrastructure.jpg";

const CAPABILITIES = [
  {
    title: "LPG Storage",
    text: "Controlled storage infrastructure designed to hold 100 Metric Tons, engineered around containment, monitoring and safe handling.",
  },
  {
    title: "Bottling Operations",
    text: "An efficient bottling line planned for accurate filling, cylinder inspection, leak testing and consistent throughput.",
  },
  {
    title: "Safety Systems",
    text: "Integrated fire protection, gas detection, emergency shutdown and structured emergency response procedures.",
  },
  {
    title: "Distribution Readiness",
    text: "Loading, dispatch and logistics planning designed to support dependable onward supply across the region.",
  },
  {
    title: "Quality Control",
    text: "Inspection and verification checkpoints across receipt, storage, filling and dispatch.",
  },
  {
    title: "Regulatory Compliance",
    text: "Development aligned with applicable Pakistani regulatory requirements and industry standards for LPG facilities.",
  },
];

const SPECS = [
  { k: "Designed Capacity", v: "100 Metric Tons" },
  { k: "Location", v: "Larkana, Sindh, Pakistan" },
  { k: "Facility Type", v: "LPG Storage & Bottling Plant" },
  { k: "Status", v: "Under Development" },
];

export const Route = createFileRoute("/infrastructure")({
  head: () => ({
    meta: [
      { title: "LPG Infrastructure | D-GAS Energy" },
      {
        name: "description",
        content:
          "A modern 100 MT LPG storage and bottling plant in Larkana, Sindh — storage, bottling, safety systems and distribution readiness.",
      },
      { property: "og:title", content: "LPG Infrastructure | D-GAS Energy" },
      {
        property: "og:description",
        content:
          "Storage, bottling, safety systems and distribution capability designed for reliability.",
      },
    ],
  }),
  component: InfrastructurePage,
});

function InfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Infrastructure"
        title="Infrastructure Engineered for Reliability"
        description="Our LPG storage and bottling plant is being developed with controlled storage, efficient bottling, structured safety systems and dependable distribution."
      />
      <InfrastructureSection withCta={false} />

      <section className="section bg-surface">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <SectionLabel index="02">Capabilities</SectionLabel>
            <SectionHeading>What the Facility Delivers</SectionHeading>
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 70} className="card-premium p-8">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <SectionLabel index="03">At a Glance</SectionLabel>
            <SectionHeading>Facility Overview</SectionHeading>
            <dl className="mt-10 divide-y divide-border border-y border-border">
              {SPECS.map((s) => (
                <div key={s.k} className="flex flex-wrap items-baseline justify-between gap-2 py-5">
                  <dt className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    {s.k}
                  </dt>
                  <dd className="text-base font-semibold text-navy">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120} className="overflow-hidden rounded-2xl">
            <img
              src={infraImg}
              alt="LPG cylinders being processed on a modern bottling line"
              width={1408}
              height={1008}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Discuss Supply and Capacity"
        description="Speak with our team about commercial LPG supply, distribution partnerships and facility capabilities."
      />
    </>
  );
}
