/**
 * Narrow, hand-picked types for the GitHub REST API's
 * "Search repositories" endpoint. Only the fields the UI actually
 * renders are declared — this is intentionally not a full mirror of
 * GitHub's schema, so the service layer stays the single place that
 * has to change if we start consuming more of the response.
 */
export interface GithubRepoOwner {
  login: string;
  avatarUrl: string;
  htmlUrl: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  owner: GithubRepoOwner;
}

export interface GithubSearchResult {
  totalCount: number;
  items: GithubRepo[];
}

/** Raw shapes as GitHub actually returns them, before mapping. */
export interface RawGithubOwner {
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface RawGithubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  owner: RawGithubOwner;
}

export interface RawGithubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: RawGithubRepo[];
}
