import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Factory,
  Gauge,
  Briefcase,
  MapPinned,
  Database,
  PackageCheck,
  Siren,
  Network,
  HardHat,
  Users,
  Leaf,
  Target,
  Compass,
  Scale,
  Lightbulb,
  Award,
  HeartHandshake,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { Counter } from "./Counter";
import { SectionHeading, SectionLabel } from "./Section";
import aboutImg from "@/assets/infrastructure.jpg";
import safetyImg from "@/assets/safety.jpg";
import leadershipImg from "@/assets/leadership.jpg";
import projectImg from "@/assets/project-larkana.jpg";
import sustainabilityImg from "@/assets/sustainability.jpg";

/* ---------------------------------- Stats --------------------------------- */

export function StatsBand() {
  return (
    <section className="relative z-10 border-b border-border bg-background">
      <div className="container-x -mt-16 lg:-mt-24">
        <div className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-lift)] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Company Incorporated", node: <Counter value={2024} /> },
            {
              label: "Designed LPG Capacity",
              node: (
                <>
                  <Counter value={100} /> MT
                </>
              ),
            },
            {
              label: "Industry Leadership Experience",
              node: (
                <>
                  <Counter value={15} suffix="+" /> Years
                </>
              ),
            },
            {
              label: "Strategic Plant Location",
              node: <span className="text-2xl lg:text-3xl">Larkana, Sindh</span>,
            },
          ].map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 90}
              className="border-b border-border p-7 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:p-9"
            >
              <div className="font-display text-3xl font-bold leading-none text-navy lg:text-4xl">
                {s.node}
              </div>
              <div className="mt-3 h-0.5 w-8 bg-accent" />
              <p className="mt-3 text-sm font-medium text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- About --------------------------------- */

export function AboutSection({ withCta = true }: { withCta?: boolean }) {
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={aboutImg}
              alt="LPG cylinders on a modern bottling line inside an industrial plant"
              width={1408}
              height={1008}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden rounded-xl bg-navy px-7 py-6 text-navy-foreground shadow-[var(--shadow-lift)] sm:block lg:-right-8">
            <p className="font-display text-3xl font-bold">100 MT</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/60">
              Designed capacity
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionLabel index="01">About Data Energy</SectionLabel>
          <SectionHeading>Energy Infrastructure Built for Tomorrow</SectionHeading>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Data Energy (Private) Limited was incorporated in March 2024 under the Securities and
              Exchange Commission of Pakistan (SECP). The company is focused on developing energy
              solutions and contributing to Pakistan's growing energy and LPG sector.
            </p>
            <p>
              As part of its commitment to supporting the country's energy needs, Data Energy is
              developing a modern LPG Storage and Bottling Plant in Larkana, Sindh, with a designed
              capacity of 100 Metric Tons — built with a strong emphasis on safety, quality,
              operational efficiency and reliability.
            </p>
            <p>
              Our objective is dependable LPG infrastructure capable of serving customers and
              businesses across the region while maintaining high standards of safety and
              responsible operations.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {["Integrity", "Innovation", "Customer Satisfaction", "Operational Excellence"].map(
              (v) => (
                <li
                  key={v}
                  className="rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary-foreground"
                >
                  {v}
                </li>
              ),
            )}
          </ul>
          {withCta ? (
            <Link
              to="/about"
              className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              Discover Our Story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- Why ---------------------------------- */

const WHY = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    text: "Safety is embedded into our infrastructure, operations, and decision-making.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    text: "Developing dependable LPG infrastructure designed for consistent energy availability.",
  },
  {
    icon: Factory,
    title: "Modern Infrastructure",
    text: "Investing in modern storage and bottling capabilities for the evolving energy market.",
  },
  {
    icon: Gauge,
    title: "Operational Excellence",
    text: "A disciplined approach to efficiency, quality, and responsible operations.",
  },
  {
    icon: Briefcase,
    title: "Experienced Leadership",
    text: "Leadership backed by extensive experience across the gas and petroleum sector.",
  },
  {
    icon: MapPinned,
    title: "Regional Impact",
    text: "Developing infrastructure that supports businesses, communities, and economic growth across Sindh and Pakistan.",
  },
];

export function WhySection() {
  return (
    <section className="section bg-surface">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <SectionLabel index="02">Our Advantage</SectionLabel>
          <SectionHeading>Why D-GAS Energy</SectionHeading>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            A young company with an experienced core — building energy infrastructure the way it
            should be built.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 70} className="card-premium group p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ Infrastructure ----------------------------- */

const INFRA = [
  { icon: Database, title: "Storage", text: "Modern LPG storage infrastructure." },
  { icon: PackageCheck, title: "Bottling", text: "Efficient LPG bottling operations." },
  { icon: Siren, title: "Safety Systems", text: "Risk management and emergency response focus." },
  {
    icon: Network,
    title: "Distribution",
    text: "Infrastructure designed to support dependable regional supply.",
  },
];

export function InfrastructureSection({ withCta = true }: { withCta?: boolean }) {
  return (
    <section className="section">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <SectionLabel index="03">LPG Infrastructure</SectionLabel>
            <SectionHeading>100 Metric Tons of Designed LPG Capacity</SectionHeading>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Larkana, Sindh, Pakistan
            </p>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Data Energy is developing a modern LPG Storage and Bottling Plant with a designed
                capacity of 100 Metric Tons. The facility is being planned around controlled
                storage, efficient bottling, structured safety systems and dependable onward
                distribution.
              </p>
              <p>
                Every element of the plant is being developed with quality and operational
                discipline as the starting point — not as an afterthought.
              </p>
            </div>
            {withCta ? (
              <Link
                to="/infrastructure"
                className="group mt-9 inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3.5 text-sm font-semibold text-navy-foreground transition-all hover:bg-primary"
              >
                Explore Our Infrastructure
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : null}
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={projectImg}
                alt="Conceptual visualisation of an LPG storage plant with bulk tanks and tanker access roads"
                width={1600}
                height={1008}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs italic text-muted-foreground">
              Conceptual visualisation. Not a photograph of the Larkana facility.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INFRA.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 70} className="card-premium group p-7">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-navy-foreground transition-colors group-hover:bg-accent">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------- Safety --------------------------------- */

const SAFETY = [
  {
    icon: ShieldCheck,
    title: "Risk Management",
    text: "Structured systems designed to identify and manage operational risks.",
  },
  {
    icon: Siren,
    title: "Emergency Preparedness",
    text: "Clear emergency response principles and procedures.",
  },
  {
    icon: HardHat,
    title: "Workforce Safety",
    text: "Protecting employees through responsible operational practices.",
  },
  {
    icon: Users,
    title: "Community Protection",
    text: "Operating with consideration for surrounding communities.",
  },
  {
    icon: Leaf,
    title: "Environmental Responsibility",
    text: "Responsible energy infrastructure development.",
  },
];

export function SafetySection() {
  return (
    <section className="surface-navy section relative overflow-hidden">
      <div className="grid-pattern absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <SectionLabel index="04" tone="dark">
              Safety &amp; Quality
            </SectionLabel>
            <SectionHeading className="text-white">
              Safety Isn't a Standard. It's Our Foundation.
            </SectionHeading>
            <p className="mt-6 text-base leading-relaxed text-white/70">
              Operational safety is a core principle of Data Energy's business. The Larkana LPG
              facility is being developed with strong emphasis on risk management, emergency
              response, workforce protection, community safety and responsible operations.
            </p>
          </Reveal>
          <Reveal delay={120} className="overflow-hidden rounded-2xl">
            <img
              src={safetyImg}
              alt="Engineers in safety gear inspecting pressure gauges and valves at a gas facility"
              width={1408}
              height={1008}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SAFETY.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 70}
              className="rounded-xl border border-white/12 bg-white/5 p-7 backdrop-blur-sm transition-colors hover:border-accent/60 hover:bg-white/10"
            >
              <item.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-5 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------- Leadership ------------------------------- */

export function LeadershipSection({ withCta = true }: { withCta?: boolean }) {
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-center lg:gap-20">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-2xl bg-navy">
            <img
              src={leadershipImg}
              alt="Silhouette of an executive overlooking an energy facility at dusk"
              width={1200}
              height={1408}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-x-5 bottom-5 rounded-lg bg-background/95 px-5 py-4 backdrop-blur">
            <p className="text-sm font-semibold text-navy">Chief Executive Officer</p>
            <p className="text-xs text-muted-foreground">Data Energy (Private) Limited</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionLabel index="05">Leadership</SectionLabel>
          <SectionHeading>Leadership Driven by Experience</SectionHeading>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              The strategic vision of Data Energy (Private) Limited is driven by its CEO, a seasoned
              industry leader with 15 years of hands-on expertise in the gas and petroleum sector.
            </p>
            <p>
              With extensive understanding of gas utilisation and the LPG industry, the CEO has
              experience navigating complex energy markets and building efficient fuel distribution
              operations.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Efficient operations",
              "Reliable supply chains",
              "Strong safety practices",
              "Forward-thinking energy solutions",
              "Responsible growth",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-foreground/85">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <div className="rounded-xl border border-border bg-secondary px-6 py-4">
              <p className="font-display text-2xl font-bold text-navy">
                <Counter value={15} suffix="+" />
              </p>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Years of industry experience
              </p>
            </div>
            {withCta ? (
              <Link
                to="/leadership"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
              >
                Meet Our Leadership
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- Vision & Mission ---------------------------- */

export function VisionMission() {
  return (
    <section className="section bg-surface">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <SectionLabel index="06">Direction</SectionLabel>
          <SectionHeading>Vision &amp; Mission</SectionHeading>
        </Reveal>

        <div className="relative mt-14 grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-0">
          <Reveal className="card-premium p-9 lg:p-12">
            <Compass className="h-8 w-8 text-primary" />
            <h3 className="mt-6 text-2xl font-bold text-navy">Our Vision</h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              To become a trusted and recognized name in Pakistan's LPG and energy sector by
              providing safe, reliable, and efficient energy solutions.
            </p>
          </Reveal>

          <div
            className="relative flex items-center justify-center py-2 lg:w-24"
            aria-hidden="true"
          >
            <span className="h-px w-24 bg-gradient-to-r from-primary/10 via-accent to-primary/10 lg:h-full lg:w-px lg:bg-gradient-to-b" />
            <span className="absolute h-2.5 w-2.5 animate-pulse rounded-full bg-accent" />
          </div>

          <Reveal delay={140} className="card-premium p-9 lg:p-12">
            <Target className="h-8 w-8 text-accent" />
            <h3 className="mt-6 text-2xl font-bold text-navy">Our Mission</h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              To develop and operate high-quality LPG infrastructure that meets industry standards,
              serves the energy needs of our customers, and contributes to the economic development
              of Sindh and Pakistan.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Values --------------------------------- */

const VALUES = [
  {
    icon: Scale,
    title: "Integrity",
    text: "Building trust through transparency and responsible business practices.",
  },
  {
    icon: ShieldCheck,
    title: "Safety",
    text: "Protecting people, infrastructure, communities, and the environment.",
  },
  {
    icon: Gauge,
    title: "Reliability",
    text: "Delivering dependable energy infrastructure and operational performance.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "Embracing better technologies, processes, and energy solutions.",
  },
  {
    icon: Award,
    title: "Excellence",
    text: "Maintaining high standards across every aspect of operations.",
  },
  {
    icon: HeartHandshake,
    title: "Responsibility",
    text: "Growing with respect for society, the environment, and Pakistan's future.",
  },
];

export function ValuesSection() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <SectionLabel index="07">What Guides Us</SectionLabel>
          <SectionHeading>Our Core Values</SectionHeading>
        </Reveal>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 60}
              className="group bg-card p-9 transition-colors hover:bg-secondary"
            >
              <v.icon
                className="h-7 w-7 text-primary transition-colors group-hover:text-accent"
                strokeWidth={1.4}
              />
              <h3 className="mt-6 text-lg font-semibold text-navy">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ Sustainability ----------------------------- */

export function SustainabilitySection({ withCta = true }: { withCta?: boolean }) {
  return (
    <section className="section bg-surface">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="overflow-hidden rounded-2xl">
          <img
            src={sustainabilityImg}
            alt="Gas pipelines running through green landscape beside a processing facility"
            width={1408}
            height={912}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Reveal>
        <Reveal delay={120}>
          <SectionLabel index="08">Sustainability</SectionLabel>
          <SectionHeading>Responsible Energy for a Sustainable Future</SectionHeading>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            We believe responsible growth and reliable energy belong together. Our approach to
            sustainability is practical: build well-designed infrastructure, operate it efficiently,
            and respect the people and environment around it.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              [
                "Responsible infrastructure",
                "Facilities planned around safe, well-managed operations.",
              ],
              [
                "Resource efficiency",
                "Reducing waste through efficient processes and disciplined operations.",
              ],
              [
                "Community responsibility",
                "Considering surrounding communities in how we plan and operate.",
              ],
              ["Long-term growth", "Building a business designed to last, not to cut corners."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 border-l-2 border-accent/70 pl-4">
                <div>
                  <p className="text-sm font-semibold text-navy">{t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ul>
          {withCta ? (
            <Link
              to="/sustainability"
              className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              Learn About Our Approach
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Project --------------------------------- */

export function ProjectHighlight() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <SectionLabel index="09">Flagship Project</SectionLabel>
          <SectionHeading>Larkana LPG Storage &amp; Bottling Plant</SectionHeading>
        </Reveal>

        <Reveal delay={100} className="mt-12 overflow-hidden rounded-2xl border border-border">
          <img
            src={projectImg}
            alt="Conceptual aerial visualisation of an LPG storage and bottling plant"
            width={1600}
            height={1008}
            loading="lazy"
            className="h-72 w-full object-cover sm:h-96"
          />
          <div className="grid gap-px bg-border sm:grid-cols-3">
            {[
              ["Location", "Larkana, Sindh, Pakistan"],
              ["Designed Capacity", "100 Metric Tons"],
              ["Status", "Under Development"],
            ].map(([k, v]) => (
              <div key={k} className="bg-card p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {k}
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-navy">{v}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <Link
            to="/projects"
            className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            View Our Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Journey --------------------------------- */

const JOURNEY = [
  ["March 2024", "Data Energy (Private) Limited incorporated under SECP."],
  ["2024 – Present", "Development of LPG infrastructure and operational planning."],
  ["Current", "Development of the 100 MT LPG Storage & Bottling Plant in Larkana."],
];

export function JourneySection() {
  return (
    <section className="section bg-surface">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <SectionLabel index="10">Company Journey</SectionLabel>
          <SectionHeading>From Incorporation to Infrastructure</SectionHeading>
        </Reveal>

        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {JOURNEY.map(([year, text], i) => (
            <Reveal as="li" key={year} delay={i * 120} className="relative pl-8 md:pl-0 md:pt-10">
              <span
                className="absolute left-0 top-1.5 h-full w-px bg-border md:left-0 md:top-4 md:h-px md:w-full"
                aria-hidden="true"
              />
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent md:left-0 md:top-[11px]" />
              <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-primary">
                {year}
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
