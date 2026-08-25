import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionLabel } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { TrendingUp, ShieldCheck, HeartHandshake, GraduationCap, Briefcase } from "lucide-react";
import careersImg from "@/assets/careers.jpg";

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Growth & Impact",
    text: "Be part of building energy infrastructure from the ground up. Your work has direct, measurable impact on Pakistan's energy landscape.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Culture",
    text: "We are building an organisation where safety is the starting point, not an afterthought. Every team member is empowered to prioritise safety.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Development",
    text: "Structured training, industry exposure and hands-on experience in modern LPG operations, safety systems and plant management.",
  },
  {
    icon: HeartHandshake,
    title: "Purpose-Driven Work",
    text: "Contribute to reliable energy access for communities and businesses across Sindh and beyond — work that matters.",
  },
];

const AREAS = [
  "Operations & Plant Management",
  "Safety, Health & Environment (SHE)",
  "Engineering & Maintenance",
  "Quality Assurance & Control",
  "Logistics & Distribution",
  "Finance & Administration",
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers | D-GAS Energy — Join Our Team" },
      {
        name: "description",
        content:
          "Explore career opportunities at Data Energy (Private) Limited. Join a team building modern LPG infrastructure in Pakistan.",
      },
      { property: "og:title", content: "Careers | D-GAS Energy" },
      {
        property: "og:description",
        content: "Build your career with an energy company focused on safety, quality and growth.",
      },
    ],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build Your Career in Energy"
        description="We are assembling a capable, motivated team to develop and operate modern LPG infrastructure. If you share our commitment to safety, quality and growth — we want to hear from you."
      />

      {/* Why D-GAS */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal className="overflow-hidden rounded-2xl">
            <img
              src={careersImg}
              alt="Engineers collaborating at a modern energy facility"
              width={1408}
              height={1008}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </Reveal>
          <Reveal delay={120}>
            <SectionLabel index="01">Why D-GAS Energy</SectionLabel>
            <SectionHeading>A Company Worth Building With</SectionHeading>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Data Energy is in its formative years — and that means every person who joins now
                has the opportunity to shape the culture, the operations and the future of the
                company.
              </p>
              <p>
                We are looking for professionals who bring experience, initiative and a genuine
                commitment to doing things properly. In return, we offer purpose, responsibility and
                the chance to be part of something significant from the very beginning.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-surface">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <SectionLabel index="02">What We Offer</SectionLabel>
            <SectionHeading>More Than Just a Job</SectionHeading>
          </Reveal>

          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 80} className="card-premium group p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <b.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-navy">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Functional Areas */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionLabel index="03">Functional Areas</SectionLabel>
            <SectionHeading>Where You Could Contribute</SectionHeading>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              As we develop our LPG facility and grow towards operational readiness, we anticipate
              opportunities across the following areas:
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {AREAS.map((area) => (
                <li key={area} className="flex items-start gap-3 text-sm text-foreground/85">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <SectionLabel index="04">Current Openings</SectionLabel>
            <SectionHeading>Positions</SectionHeading>
            <div className="mt-6 rounded-2xl border border-border bg-surface p-8 text-center">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/8 text-primary">
                <Briefcase className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-navy">Hiring Updates Coming Soon</h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                We are currently in the development phase. As we move closer to operational
                readiness, specific roles will be announced here and through our official channels.
              </p>
              <p className="mt-6 text-sm text-muted-foreground">
                Interested?{" "}
                <a
                  href="/contact"
                  className="font-semibold text-primary transition-colors hover:text-accent"
                >
                  Send us your CV
                </a>{" "}
                and we'll keep your details on file.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Ready to Build Something That Matters?"
        description="Send us your CV and a brief introduction. We'll be in touch as opportunities arise."
        primaryLabel="Contact Us"
      />
    </>
  );
}
