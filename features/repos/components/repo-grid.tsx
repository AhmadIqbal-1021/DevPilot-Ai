import type { GithubRepo } from "@/types/github";
import { RepoCard } from "./repo-card";

export function RepoGrid({ repos }: { repos: GithubRepo[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  );
}
