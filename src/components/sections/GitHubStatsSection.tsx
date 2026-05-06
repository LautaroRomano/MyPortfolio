import Image from "next/image";

import { fetchGithubStats } from "@/lib/github";
import { site } from "@/content/portfolio";

const nf = new Intl.NumberFormat("en");

function StatsFallback() {
  return (
    <p className="gh-api-fallback reveal" role="status">
      No se pudieron cargar las estadísticas de GitHub vía API. Podés seguir usando el{" "}
      <a
        href={`https://github.com/${site.githubUsername}`}
        className="gh-inline-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        perfil público en GitHub
      </a>
      . Opcional: agregá <code className="gh-inline-code">GITHUB_TOKEN</code> en{" "}
      <code className="gh-inline-code">.env.local</code> para aumentar el límite de
      solicitudes por hora (útil si el servidor comparte IP).
    </p>
  );
}

export async function GitHubStatsSection() {
  const result = await fetchGithubStats(site.githubUsername);
  if (!result.ok) {
    return (
      <section id="github-stats" className="section-wrap section-wrap--muted">
        <p className="section-label reveal">Open Source</p>
        <h2 className="section-title reveal">GitHub Activity</h2>
        <StatsFallback />
      </section>
    );
  }

  const {
    stats: { user, totalStarsOnRepos, topLanguages, featuredRepos },
  } = result;

  const statItems = [
    { value: user.public_repos, label: "Repositorios públicos" },
    { value: user.followers, label: "Seguidores" },
    { value: user.following, label: "Siguiendo" },
    { value: totalStarsOnRepos, label: "Estrellas en repos" },
  ] as const;

  return (
    <section id="github-stats" className="section-wrap section-wrap--muted">
      <p className="section-label reveal">Open Source</p>
      <h2 className="section-title reveal">GitHub Activity</h2>
      <p className="section-desc reveal gh-lead">
        Datos desde la{" "}
        <a
          href="https://docs.github.com/en/rest"
          target="_blank"
          rel="noopener noreferrer"
          className="gh-inline-link"
        >
          GitHub REST API
        </a>{" "}
        (revalidación en caché cada ~1 h).
      </p>

      <div className="gh-dashboard reveal">
        <div className="gh-profile-card">
          <Image
            src={user.avatar_url}
            alt={`Avatar de ${user.login}`}
            width={88}
            height={88}
            className="gh-avatar"
          />
          <div className="gh-profile-text">
            <div className="gh-profile-name">
              {user.name ?? user.login}
              <span className="gh-profile-login">@{user.login}</span>
            </div>
            {user.bio ? <p className="gh-bio">{user.bio}</p> : null}
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="gh-profile-cta"
            >
              Abrir perfil en GitHub →
            </a>
          </div>
        </div>

        <div className="gh-stat-grid" role="list" aria-label="Resumen del perfil">
          {statItems.map((s) => (
            <div key={s.label} className="stat-card gh-stat-tile" role="listitem">
              <div className="stat-card-value">{nf.format(s.value)}</div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          ))}
        </div>

        {topLanguages.length > 0 ? (
          <div className="gh-panel">
            <h3 className="gh-panel-title">Lenguajes (por nº de repositorios)</h3>
            <div className="gh-lang-bars">
              {topLanguages.map((lang) => (
                <div key={lang.name} className="gh-lang-row">
                  <div className="gh-lang-head">
                    <span className="gh-lang-name">{lang.name}</span>
                    <span className="gh-lang-meta">
                      {lang.repoCount} repo{lang.repoCount === 1 ? "" : "s"} ·{" "}
                      {lang.pct}%
                    </span>
                  </div>
                  <div className="gh-lang-track" aria-hidden>
                    <div
                      className="gh-lang-fill"
                      style={{ width: `${Math.max(lang.pct, 1)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {featuredRepos.length > 0 ? (
          <div className="gh-panel">
            <h3 className="gh-panel-title">Repos destacados</h3>
            <ul className="gh-repo-list">
              {featuredRepos.map((r) => (
                <li key={r.html_url}>
                  <a href={r.html_url} target="_blank" rel="noopener noreferrer">
                    <span className="gh-repo-name">{r.name}</span>
                  </a>
                  <span className="gh-repo-meta">
                    ★ {r.stars}
                    {r.language ? (
                      <>
                        {" "}
                        · <span className="gh-repo-lang">{r.language}</span>
                      </>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
