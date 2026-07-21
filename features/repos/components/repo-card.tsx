import Image from "next/image";
import { Star, GitFork } from "lucide-react";
import type { GithubRepo } from "@/types/github";
import { languageColor, formatCount } from "../utils/format";

interface RepoCardProps {
  repo: GithubRepo;
}

/**
 * Purpose: render one search result.
 * Responsibilities: presentational only — no fetching, no state.
 * Expected props: a single GithubRepo (already mapped from the raw
 * API shape by the service layer).
 * Future extensibility: Week 2's bookmark feature adds a save button
 * here; this card's layout already reserves visual room top-right.
 */
export function RepoCard({ repo }: RepoCardProps) {
  return (
    <a
      href={repo.htmlUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-subtle)]"
    >
      <div className="flex items-start gap-3">
        <Image
          src={repo.owner.avatarUrl}
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 shrink-0 rounded-[var(--radius-sm)] border border-[var(--color-border)]"
          unoptimized
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
            {repo.fullName}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">{repo.owner.login}</p>
        </div>
      </div>

      <p className="line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {repo.description ?? "No description provided."}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--color-text-muted)]">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: languageColor(repo.language) }}
              aria-hidden
            />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5" />
          {formatCount(repo.stars)}
        </span>
        <span className="flex items-center gap-1">
          <GitFork className="h-3.5 w-3.5" />
          {formatCount(repo.forks)}
        </span>
      </div>
    </a>
  );
}
