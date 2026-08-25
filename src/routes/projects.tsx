import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProjectHighlight } from "@/components/site/sections";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionLabel } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Milestone, HardHat, ClipboardCheck, Truck, ShieldCheck, CheckCircle } from "lucide-react";

const PHASES = [
  {
    icon: ClipboardCheck,
    title: "Planning & Approvals",
    text: "Site selection, feasibility analysis, regulatory applications and detailed engineering design for the 100 MT facility.",
    status: "Complete",
  },
  {
    icon: HardHat,
    title: "Construction & Installation",
    text: "Civil works, storage tank fabrication, bottling line installation, safety systems integration and utility connections.",
    status: "In Progress",
  },
  {
    icon: ShieldCheck,
    title: "Testing & Commissioning",
    text: "Pressure testing, leak checks, safety system validation, fire protection drills and regulatory inspection prior to operations.",
    status: "Upcoming",
  },
  {
    icon: Truck,
    title: "Operations & Distribution",
    text: "Commencement of LPG receipt, storage, bottling and dispatch — serving customers and businesses across Sindh.",
    status: "Upcoming",
  },
];

const SCOPE = [
  { k: "Project Name", v: "Larkana LPG Storage & Bottling Plant" },
  { k: "Facility Type", v: "LPG Storage & Bottling" },
  { k: "Designed Capacity", v: "100 Metric Tons" },
  { k: "Location", v: "Larkana, Sindh, Pakistan" },
  { k: "Developer", v: "Data Energy (Private) Limited" },
  { k: "Status", v: "Under Development" },
];

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | D-GAS Energy — Larkana LPG Plant" },
      {
        name: "description",
        content:
          "Explore Data Energy's flagship project: a 100 MT LPG storage and bottling plant under development in Larkana, Sindh, Pakistan.",
      },
      { property: "og:title", content: "Projects | D-GAS Energy" },
      {
        property: "og:description",
        content: "Our flagship Larkana LPG plant — from planning through operations.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Developing Energy Infrastructure for Pakistan"
        description="Our flagship project — a 100 MT LPG Storage and Bottling Plant in Larkana, Sindh — is the foundation of our commitment to reliable energy supply."
      />
      <ProjectHighlight />

      {/* Development Phases */}
      <section className="section bg-surface">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <SectionLabel index="02">Development Phases</SectionLabel>
            <SectionHeading>From Blueprint to Operations</SectionHeading>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              The Larkana LPG plant is progressing through a disciplined development process — each
              phase built on the completion of the one before it.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {PHASES.map((phase, i) => (
              <Reveal key={phase.title} delay={i * 90} className="card-premium group p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <phase.icon className="h-6 w-6" />
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      phase.status === "Complete"
                        ? "bg-green-100 text-green-700"
                        : phase.status === "In Progress"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {phase.status}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-navy">{phase.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{phase.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project Scope */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-20">
          <Reveal>
            <SectionLabel index="03">Project Scope</SectionLabel>
            <SectionHeading>Facility at a Glance</SectionHeading>
            <dl className="mt-10 divide-y divide-border border-y border-border">
              {SCOPE.map((s) => (
                <div key={s.k} className="flex flex-wrap items-baseline justify-between gap-2 py-5">
                  <dt className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    {s.k}
                  </dt>
                  <dd className="text-base font-semibold text-navy">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <SectionLabel index="04">Our Approach</SectionLabel>
            <SectionHeading>Built Right from Day One</SectionHeading>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Every aspect of the Larkana project is being developed with careful attention to
                quality, safety and operational efficiency. We are not cutting corners and we are
                not rushing.
              </p>
              <p>
                The goal is infrastructure that operates reliably for decades — serving the region's
                energy needs while maintaining the highest safety and environmental standards.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {[
                "Designed to applicable Pakistani LPG industry standards",
                "Safety and environmental considerations from the earliest design stage",
                "Infrastructure planned for long-term operational reliability",
                "Community and regional impact factored into planning",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground/85">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Interested in Our Projects?"
        description="Speak with our team about the Larkana plant, partnership opportunities and regional energy development."
        primaryLabel="Get in Touch"
      />
    </>
  );
}
