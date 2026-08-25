import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SustainabilitySection } from "@/components/site/sections";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionLabel } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Leaf, Wind, Recycle, Users2 } from "lucide-react";

const AREAS = [
  {
    icon: Wind,
    title: "Cleaner Fuel",
    text: "LPG burns cleaner than many traditional fuels, supporting reduced emissions for households and industry.",
  },
  {
    icon: Leaf,
    title: "Environmental Care",
    text: "Facility development planned with containment, emission control and responsible resource use in mind.",
  },
  {
    icon: Recycle,
    title: "Efficient Operations",
    text: "Minimising waste and product loss through disciplined handling, maintenance and process control.",
  },
  {
    icon: Users2,
    title: "Community Impact",
    text: "Local employment, skills development and dependable energy access for the communities we operate in.",
  },
];

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [
      { title: "Sustainability | D-GAS Energy" },
      {
        name: "description",
        content:
          "D-GAS Energy's approach to responsible operations: cleaner LPG fuel, environmental care, efficient operations and community impact.",
      },
      { property: "og:title", content: "Sustainability | D-GAS Energy" },
      {
        property: "og:description",
        content: "Responsible energy development for Sindh and Pakistan.",
      },
    ],
  }),
  component: SustainabilityPage,
});

function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="Responsible Energy for a Growing Nation"
        description="Energy infrastructure carries responsibility. We are developing ours with environmental care, efficient operations and lasting community value."
      />
      <SustainabilitySection withCta={false} />

      <section className="section">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <SectionLabel index="02">Focus Areas</SectionLabel>
            <SectionHeading>Where We Focus</SectionHeading>
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {AREAS.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 80} className="card-premium group p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <a.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-navy">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Building Energy Responsibly"
        description="Talk to us about our environmental and community commitments in Larkana and across Sindh."
      />
    </>
  );
}
