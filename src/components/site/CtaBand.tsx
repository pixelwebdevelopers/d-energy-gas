import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBand({
  title = "Let's Build the Future of Energy Together",
  description = "Whether you represent a business, a partner organisation, or a regional stakeholder, our team is ready to talk.",
  primaryLabel = "Talk to Our Team",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="section bg-surface">
      <div className="container-x">
        <Reveal className="surface-navy relative overflow-hidden rounded-2xl px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div className="grid-pattern absolute inset-0 opacity-25" aria-hidden="true" />
          <div
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <span className="rule-accent" />
              <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                {title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">{description}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View Our Projects
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
