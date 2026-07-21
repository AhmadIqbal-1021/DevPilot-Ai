import { SearchX } from "lucide-react";

interface RepoEmptyStateProps {
  query: string;
}

export function RepoEmptyState({ query }: RepoEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-bg-subtle)] text-[var(--color-text-muted)]">
        <SearchX className="h-6 w-6" />
      </div>
      <div>
        <p className="text-base font-semibold text-[var(--color-text-primary)]">No repositories found</p>
        <p className="mx-auto mt-1.5 max-w-sm text-sm text-[var(--color-text-secondary)]">
          {query ? (
            <>Nothing matched &ldquo;{query}&rdquo;. Try a different term or clear the language filter.</>
          ) : (
            "Try a different language filter."
          )}
        </p>
      </div>
    </div>
  );
}
