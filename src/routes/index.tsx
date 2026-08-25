import { createFileRoute } from "@tanstack/react-router";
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
import { HeroCarousel } from "@/components/site/HeroCarousel";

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
      <HeroCarousel />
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

