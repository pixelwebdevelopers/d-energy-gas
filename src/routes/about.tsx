import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import {
  AboutSection,
  VisionMission,
  ValuesSection,
  JourneySection,
  WhySection,
} from "@/components/site/sections";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | D-GAS Energy — Data Energy (Private) Limited" },
      {
        name: "description",
        content:
          "Incorporated in March 2024 under SECP, Data Energy (Private) Limited is building modern LPG infrastructure in Sindh, Pakistan.",
      },
      { property: "og:title", content: "About D-GAS Energy" },
      {
        property: "og:description",
        content: "Our story, vision, mission and the values behind Data Energy (Private) Limited.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A New Energy Company Built on Experience"
        description="Data Energy (Private) Limited was incorporated in March 2024 under the Securities and Exchange Commission of Pakistan, with a clear focus on Pakistan's growing energy and LPG sector."
      />
      <AboutSection withCta={false} />
      <VisionMission />
      <ValuesSection />
      <JourneySection />
      <WhySection />
      <CtaBand />
    </>
  );
}
