import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  accent?: boolean;
}

/**
 * Purpose: one tile in the features bento grid.
 * Responsibilities: presentational only — icon/title/description.
 * Expected props: icon (Lucide component), title, description,
 * optional className to control grid span from the parent, optional
 * accent flag for the one highlighted tile per grid.
 * Future extensibility: the same shape will render dashboard
 * "capability" tiles once authenticated modules ship.
 */
export function FeatureCard({ icon: Icon, title, description, className, accent = false }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border p-6 transition-colors sm:p-7",
        accent
          ? "border-[var(--color-accent)]/40 bg-[var(--color-accent-soft)]"
          : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]",
        className
      )}
    >
      <div
        className={cn(
          "mb-5 flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)]",
          accent ? "bg-[var(--color-accent)] text-[var(--color-accent-contrast)]" : "bg-[var(--color-bg-subtle)] text-[var(--color-accent)]"
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-[var(--color-text-primary)]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">{description}</p>
      </div>
    </div>
  );
}
