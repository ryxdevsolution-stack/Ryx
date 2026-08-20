/**
 * GitHub enrichment for the curated project list.
 *
 * GitHub is no longer the source of truth for the portfolio — see ./projects.
 * This module only decorates curated entries with live repo stats. Every failure
 * mode (rate limit, network error, missing repo) degrades to "no stats" rather
 * than an empty portfolio.
 */

import { GITHUB_ORG, PROJECTS, type Project } from "./projects";

interface GitHubRepo {
  name: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
}

/** A curated project plus whatever GitHub could tell us about it. */
export interface ProjectCard extends Project {
  githubUrl: string | null;
  stars: number;
  forks: number;
  /** Last push to the repo, ISO string. Empty when there is no repo. */
  updatedAt: string;
}

function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/** Fetch the org's repos once, keyed by lowercased name. Never throws. */
async function fetchRepoIndex(): Promise<Map<string, GitHubRepo>> {
  const index = new Map<string, GitHubRepo>();
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_ORG}/repos?per_page=100&type=public`,
      // force-cache, not revalidate: a time-based revalidate would turn the
      // portfolio page back into ISR, and ISR rewrites the committed .next
      // artifact on the server. Stats refresh on the next build.
      { headers: buildHeaders(), cache: "force-cache" }
    );
    if (!res.ok) {
      console.error(`GitHub API error: ${res.status} ${res.statusText}`);
      return index;
    }
    const repos: GitHubRepo[] = await res.json();
    for (const repo of repos) index.set(repo.name.toLowerCase(), repo);
  } catch (error) {
    console.error("GitHub API unreachable:", error);
  }
  return index;
}

/**
 * Return every curated project, decorated with GitHub stats where a repo exists.
 * Order always follows PROJECTS — never GitHub's `updated_at`.
 */
export async function getProjects(): Promise<ProjectCard[]> {
  const index = await fetchRepoIndex();

  return PROJECTS.map((project) => {
    const repo = project.repo ? index.get(project.repo.toLowerCase()) : undefined;
    return {
      ...project,
      githubUrl: repo?.html_url ?? null,
      stars: repo?.stargazers_count ?? 0,
      forks: repo?.forks_count ?? 0,
      updatedAt: repo?.pushed_at ?? "",
    };
  });
}
