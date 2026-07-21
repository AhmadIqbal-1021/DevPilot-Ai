import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { searchRepositories, DEFAULT_REPO_QUERY } from "@/services/github";
import { ApiError } from "@/lib/api-client";
import { useDebouncedValue } from "@/hooks/use-debounced-value";

export const REPO_LANGUAGES = [
  "All",
  "TypeScript",
  "JavaScript",
  "Python",
  "Go",
  "Rust",
  "Java",
  "C++",
] as const;

export type RepoLanguage = (typeof REPO_LANGUAGES)[number];

/**
 * Purpose: single source of truth for the Repo Explorer's data and
 * filter state. Wraps TanStack Query so loading/error/caching/request
 * de-duping don't have to be hand-rolled — the hook's return shape is
 * a small, UI-friendly status machine that components map directly to
 * loading/error/empty/success rendering. No fetch or GitHub-specific
 * logic ever touches a component.
 * Future extensibility: the query key (["repos", query, language])
 * is the seam Week 2's bookmark/save feature or pagination would key
 * off next — nothing here changes shape to support that.
 */
export function useRepoSearch() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<RepoLanguage>("All");
  const debouncedQuery = useDebouncedValue(query, 400);

  const result = useQuery({
    queryKey: ["repos", "search", debouncedQuery, language],
    queryFn: ({ signal }) => searchRepositories({ query: debouncedQuery, language, signal }),
    placeholderData: keepPreviousData,
  });

  const apiError =
    result.error instanceof ApiError
      ? result.error
      : result.error
        ? new ApiError("Something unexpected went wrong. Please try again.", "unknown")
        : null;

  return {
    query,
    setQuery,
    language,
    setLanguage,
    isDefaultQuery: debouncedQuery.trim().length === 0,
    defaultQueryLabel: DEFAULT_REPO_QUERY,
    repos: result.data?.items ?? [],
    totalCount: result.data?.totalCount ?? 0,
    status: result.isError ? ("error" as const) : result.isPending ? ("loading" as const) : ("success" as const),
    isInitialLoad: result.isPending,
    isRefetching: result.isFetching && !result.isPending,
    error: apiError,
    retry: () => result.refetch(),
  };
}
