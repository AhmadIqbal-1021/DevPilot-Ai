import * as React from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

/**
 * Purpose: enforce one consistent vertical rhythm between all landing
 * page sections instead of each section picking its own padding.
 * Responsibilities: vertical spacing + optional id (for in-page nav
 * anchors) + optional bordered-top divider.
 * Expected props: id, className, divider, children.
 * Future extensibility: dashboard/report pages can reuse this for
 * the same vertical rhythm inside authenticated layouts.
 */
interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  divider?: boolean;
}

export function Section({ id, className, divider = false, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 sm:py-20 lg:py-28",
        divider && "border-t border-[var(--color-border)]",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "items-start text-left max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.1] tracking-tight text-[var(--color-text-primary)] font-[family-name:var(--font-display)]">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export { Container };
