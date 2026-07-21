function RepoCardSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 shrink-0 animate-pulse rounded-[var(--radius-sm)] bg-[var(--color-bg-subtle)]" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 w-3/4 animate-pulse rounded bg-[var(--color-bg-subtle)]" />
          <div className="h-3 w-1/3 animate-pulse rounded bg-[var(--color-bg-subtle)]" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full animate-pulse rounded bg-[var(--color-bg-subtle)]" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-[var(--color-bg-subtle)]" />
      </div>
      <div className="mt-auto flex gap-4">
        <div className="h-3 w-14 animate-pulse rounded bg-[var(--color-bg-subtle)]" />
        <div className="h-3 w-10 animate-pulse rounded bg-[var(--color-bg-subtle)]" />
        <div className="h-3 w-10 animate-pulse rounded bg-[var(--color-bg-subtle)]" />
      </div>
    </div>
  );
}

export function RepoGridSkeleton({ count = 9 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Loading repositories"
    >
      {Array.from({ length: count }).map((_, i) => (
        <RepoCardSkeleton key={i} />
      ))}
    </div>
  );
}
