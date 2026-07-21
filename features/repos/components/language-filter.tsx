"use client";

import { ChevronDown } from "lucide-react";
import { REPO_LANGUAGES, type RepoLanguage } from "../hooks/use-repo-search";

interface LanguageFilterProps {
  value: RepoLanguage;
  onChange: (value: RepoLanguage) => void;
}

/**
 * Purpose: narrow results to one language.
 * Responsibilities: presentational select, emits the chosen language —
 * no query-building logic here (that's the service layer's job).
 */
export function LanguageFilter({ value, onChange }: LanguageFilterProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as RepoLanguage)}
        aria-label="Filter by language"
        className="h-12 w-full appearance-none rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-4 pr-10 text-sm text-[var(--color-text-primary)] transition-colors focus-visible:border-[var(--color-accent)] focus-visible:outline-none sm:w-44"
      >
        {REPO_LANGUAGES.map((lang) => (
          <option key={lang} value={lang}>
            {lang === "All" ? "All languages" : lang}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
    </div>
  );
}
