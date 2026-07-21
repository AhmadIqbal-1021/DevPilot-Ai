"use client";

import { useRepoSearch } from "../hooks/use-repo-search";
import { RepoSearchInput } from "./repo-search-input";
import { LanguageFilter } from "./language-filter";
import { RepoGrid } from "./repo-grid";
import { RepoGridSkeleton } from "./repo-grid-skeleton";
import { RepoErrorState } from "./repo-error-state";
import { RepoEmptyState } from "./repo-empty-state";

/**
 * Purpose: the Repository Explorer's top-level client component.
 * Responsibilities: wires filter inputs to useRepoSearch and renders
 * exactly one of {skeleton, error, empty, grid} based on its status —
 * the UI never shows a blank screen while data is in flight or absent.
 * Expected props: none — fully self-contained feature entry point.
 * Future extensibility: bookmarking will add a per-card action inside
 * RepoGrid/RepoCard without this component's control flow changing.
 */
export function RepoExplorer() {
  const {
    query,
    setQuery,
    language,
    setLanguage,
    isDefaultQuery,
    defaultQueryLabel,
    repos,
    totalCount,
    status,
    isInitialLoad,
    isRefetching,
    error,
    retry,
  } = useRepoSearch();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <RepoSearchInput value={query} onChange={setQuery} isRefetching={isRefetching} />
        <LanguageFilter value={language} onChange={setLanguage} />
      </div>

      {status === "success" && (
        <p className="text-xs text-[var(--color-text-muted)]">
          {isDefaultQuery ? (
            <>
              Showing popular repositories ({defaultQueryLabel}) ·{" "}
              {totalCount.toLocaleString()} total matches
            </>
          ) : (
            <>{totalCount.toLocaleString()} repositories found</>
          )}
        </p>
      )}

      {isInitialLoad && <RepoGridSkeleton />}

      {status === "error" && error && <RepoErrorState error={error} onRetry={retry} />}

      {status === "success" && repos.length === 0 && <RepoEmptyState query={query} />}

      {status === "success" && repos.length > 0 && <RepoGrid repos={repos} />}
    </div>
  );
}
