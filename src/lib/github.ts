const GITHUB_API = "https://api.github.com";

export type GithubUserPayload = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

export type GithubRepoPayload = {
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  language: string | null;
};

export type GithubLanguageSlice = {
  name: string;
  repoCount: number;
  pct: number;
};

export type GithubFeaturedRepo = {
  name: string;
  html_url: string;
  stars: number;
  language: string | null;
};

export type GithubStatsPayload = {
  user: GithubUserPayload;
  totalStarsOnRepos: number;
  topLanguages: GithubLanguageSlice[];
  featuredRepos: GithubFeaturedRepo[];
};

function ghHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    // La API REST de GitHub exige User-Agent sin depender solo del cliente.
    "User-Agent": "Next.js-portfolio (https://github.com/LautaroRomano)",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchJson<T>(
  url: string,
): Promise<{ ok: true; data: T } | { ok: false; status: number }> {
  try {
    const res = await fetch(url, {
      headers: ghHeaders(),
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      return { ok: false, status: res.status };
    }
    const data = (await res.json()) as T;
    return { ok: true, data };
  } catch {
    return { ok: false, status: 0 };
  }
}

export async function fetchAllOwnedRepos(
  login: string,
): Promise<GithubRepoPayload[]> {
  const out: GithubRepoPayload[] = [];
  for (let page = 1; page <= 15; page += 1) {
    const url = `${GITHUB_API}/users/${encodeURIComponent(login)}/repos?type=owner&per_page=100&page=${page}&sort=pushed`;
    const r = await fetchJson<GithubRepoPayload[]>(url);
    if (!r.ok || !Array.isArray(r.data) || r.data.length === 0) break;
    out.push(...r.data);
    if (r.data.length < 100) break;
  }
  return out;
}

/** Datos públicos desde https://docs.github.com/en/rest/users/users */
export async function fetchGithubStats(
  username: string,
): Promise<{ ok: true; stats: GithubStatsPayload } | { ok: false; status: number }> {
  const userUrl = `${GITHUB_API}/users/${encodeURIComponent(username)}`;
  const u = await fetchJson<GithubUserPayload>(userUrl);
  if (!u.ok) {
    return { ok: false, status: u.status };
  }
  if (!u.data?.login) {
    return { ok: false, status: 502 };
  }

  const repos = await fetchAllOwnedRepos(u.data.login);
  const user = u.data;

  const nonForkNonArchived = repos.filter((r) => !r.fork && !r.archived);
  const totalStarsOnRepos = nonForkNonArchived.reduce(
    (acc, r) => acc + r.stargazers_count,
    0,
  );

  const langCounts = new Map<string, number>();
  for (const r of nonForkNonArchived) {
    if (!r.language) continue;
    langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
  }
  const denom = [...langCounts.values()].reduce((a, b) => a + b, 0);
  const topLanguages: GithubLanguageSlice[] = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, repoCount]) => ({
      name,
      repoCount,
      pct: denom ? Math.round((repoCount / denom) * 100) : 0,
    }));

  const featuredRepos: GithubFeaturedRepo[] = [...nonForkNonArchived]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5)
    .map((r) => ({
      name: r.name,
      html_url: r.html_url,
      stars: r.stargazers_count,
      language: r.language,
    }));

  return {
    ok: true,
    stats: {
      user,
      totalStarsOnRepos,
      topLanguages,
      featuredRepos,
    },
  };
}
