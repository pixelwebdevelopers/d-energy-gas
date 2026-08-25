import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  index,
  tone = "light",
  className,
}: {
  children: ReactNode;
  index?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]",
        tone === "dark" ? "text-brand-light" : "text-primary",
        className,
      )}
    >
      {index ? (
        <span
          className={cn("font-mono", tone === "dark" ? "text-white/40" : "text-muted-foreground")}
        >
          {index}
        </span>
      ) : null}
      <span className="rule-accent" />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={cn("mt-5 text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-5xl", className)}>
      {children}
    </Tag>
  );
}
