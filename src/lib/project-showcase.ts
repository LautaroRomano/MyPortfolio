import { fetchAllOwnedRepos } from "@/lib/github";
import type { FeaturedProject } from "@/types/portfolio";

export type ShowcaseProject = FeaturedProject & {
  source: "manual" | "github";
};

function repoNameFromGithubUrl(url: string): string | null {
  const m = url.match(/github\.com\/[^/]+\/([^/#?]+)/i);
  return m?.[1] ?? null;
}

export async function mergeShowcaseProjects(
  githubUsername: string,
  featured: FeaturedProject[],
): Promise<ShowcaseProject[]> {
  const repos = await fetchAllOwnedRepos(githubUsername);

  const excluded = new Set<string>();
  for (const p of featured) {
    if (p.githubUrl) {
      const n = repoNameFromGithubUrl(p.githubUrl);
      if (n) excluded.add(n);
    }
  }

  const fromGithub: ShowcaseProject[] = repos
    .filter((r) => !r.fork && !r.archived && !excluded.has(r.name))
    .map((r) => {
      const home = r.homepage?.trim();
      return {
        slug: r.name,
        name: r.name,
        description: (r.description ?? "").trim() || "Sin descripción en GitHub.",
        language: r.language ?? undefined,
        stars: r.stargazers_count,
        githubUrl: r.html_url,
        liveUrl: home || undefined,
        source: "github" as const,
      };
    });

  const manual: ShowcaseProject[] = featured.map((p) => ({
    ...p,
    source: "manual" as const,
  }));

  return [...manual, ...fromGithub];
}
