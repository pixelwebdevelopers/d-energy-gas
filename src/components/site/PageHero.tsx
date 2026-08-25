import type { ReactNode } from "react";
import headerBg from "@/assets/page-header.jpg";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="surface-navy relative overflow-hidden pt-28 pb-16 lg:pt-40 lg:pb-24">
      <img
        src={headerBg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={700}
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-[var(--gradient-navy)] opacity-80" aria-hidden="true" />
      <div className="grid-pattern absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="container-x relative max-w-4xl">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-light">
          <span className="rule-accent" />
          {eyebrow}
        </p>
        <h1 className="mt-6 text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{description}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
