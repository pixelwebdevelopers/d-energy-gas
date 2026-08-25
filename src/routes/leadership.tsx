import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { LeadershipSection } from "@/components/site/sections";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionLabel } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Compass, Users, ShieldCheck, TrendingUp } from "lucide-react";

const PRINCIPLES = [
  {
    icon: Compass,
    title: "Direction with Discipline",
    text: "Long-term strategy for infrastructure that must operate safely for decades, not quarters.",
  },
  {
    icon: ShieldCheck,
    title: "Accountability",
    text: "Safety and compliance decisions are owned at leadership level, not delegated away.",
  },
  {
    icon: Users,
    title: "People First",
    text: "Building a competent, trained and motivated team is treated as core infrastructure.",
  },
  {
    icon: TrendingUp,
    title: "Sustainable Growth",
    text: "Growth pursued at a pace our safety and quality standards can genuinely support.",
  },
];

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership | D-GAS Energy" },
      {
        name: "description",
        content:
          "Leadership at Data Energy (Private) Limited is backed by extensive experience across Pakistan's gas and petroleum sector.",
      },
      { property: "og:title", content: "Leadership | D-GAS Energy" },
      {
        property: "og:description",
        content: "Experienced leadership guiding D-GAS Energy's LPG infrastructure development.",
      },
    ],
  }),
  component: LeadershipPage,
});

function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Experience That Anchors Every Decision"
        description="Our leadership brings extensive hands-on experience across the gas and petroleum sector, guiding D-GAS Energy with a focus on safety, quality and long-term reliability."
      />
      <LeadershipSection withCta={false} />

      <section className="section bg-surface">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <SectionLabel index="02">Leadership Principles</SectionLabel>
            <SectionHeading>How We Lead</SectionHeading>
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80} className="card-premium group p-8">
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

      <CtaBand
        title="Partner With an Experienced Team"
        description="Our leadership team is available to discuss partnerships, supply arrangements and regional development."
        primaryLabel="Contact Leadership"
      />
    </>
  );
}
