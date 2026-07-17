import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[var(--color-text-primary)]",
        className
      )}
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent)] text-[var(--color-accent-contrast)]">
        <span className="font-[family-name:var(--font-mono)] text-[13px] font-bold">D</span>
      </span>
      DevPilot
      <span className="text-[var(--color-accent)]">AI</span>
    </Link>
  );
}
