import { apiClient } from "@/lib/api-client";
import type { GithubRepo, GithubSearchResult, RawGithubSearchResponse, RawGithubRepo } from "@/types/github";

const GITHUB_API_BASE = "https://api.github.com";

/**
 * Default query shown before the person types anything — a broad,
 * high-signal set of popular repositories rather than an empty state.
 */
export const DEFAULT_REPO_QUERY = "stars:>10000";

function mapRepo(raw: RawGithubRepo): GithubRepo {
  return {
    id: raw.id,
    name: raw.name,
    fullName: raw.full_name,
    htmlUrl: raw.html_url,
    description: raw.description,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    language: raw.language,
    updatedAt: raw.updated_at,
    owner: {
      login: raw.owner.login,
      avatarUrl: raw.owner.avatar_url,
      htmlUrl: raw.owner.html_url,
    },
  };
}

interface SearchRepositoriesParams {
  query: string;
  language?: string;
  perPage?: number;
  signal?: AbortSignal;
}

/**
 * Searches public GitHub repositories by name/description/topic.
 * A bare search term (no qualifiers) is broadened with `in:name,description`
 * so casual queries like "react" behave the way people expect from a
 * search box rather than GitHub's stricter default. An optional
 * `language` filter is appended as its own qualifier.
 */
export async function searchRepositories({
  query,
  language,
  perPage = 24,
  signal,
}: SearchRepositoriesParams): Promise<GithubSearchResult> {
  const hasQualifier = /[a-z]+:/i.test(query);
  const base = query.trim().length === 0
    ? DEFAULT_REPO_QUERY
    : hasQualifier
      ? query
      : `${query} in:name,description`;

  const q = language && language !== "All" ? `${base} language:${language}` : base;

  const url = `${GITHUB_API_BASE}/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=${perPage}`;

  const raw = await apiClient.get<RawGithubSearchResponse>(url, { signal });

  return {
    totalCount: raw.total_count,
    items: raw.items.map(mapRepo),
  };
}
