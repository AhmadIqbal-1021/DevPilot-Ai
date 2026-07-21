import { AlertTriangle, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ApiError } from "@/lib/api-client";

interface RepoErrorStateProps {
  error: ApiError;
  onRetry: () => void;
}

export function RepoErrorState({ error, onRetry }: RepoErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-danger)]/10 text-[var(--color-danger)]">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <div>
        <p className="text-base font-semibold text-[var(--color-text-primary)]">
          Couldn&apos;t load repositories
        </p>
        <p className="mx-auto mt-1.5 max-w-sm text-sm text-[var(--color-text-secondary)]">
          {error.message}
        </p>
      </div>
      <Button variant="secondary" size="sm" onClick={onRetry}>
        <RotateCw className="h-3.5 w-3.5" />
        Try again
      </Button>
    </div>
  );
}
