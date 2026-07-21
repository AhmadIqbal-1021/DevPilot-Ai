"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface RepoSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  isRefetching: boolean;
}

export function RepoSearchInput({ value, onChange, isRefetching }: RepoSearchInputProps) {
  return (
    <div className="relative w-full">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search repositories by name, description, or topic…"
        aria-label="Search GitHub repositories"
        className={cn(
          "h-12 w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-11 pr-11 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]",
          "transition-colors focus-visible:border-[var(--color-accent)] focus-visible:outline-none"
        )}
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {isRefetching ? "Updating results…" : "Results updated"}
      </span>
    </div>
  );
}
