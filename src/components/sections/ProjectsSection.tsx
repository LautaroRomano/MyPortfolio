import { projects, site } from "@/content/portfolio";
import { mergeShowcaseProjects } from "@/lib/project-showcase";

export async function ProjectsSection() {
  const list = await mergeShowcaseProjects(site.githubUsername, projects);

  return (
    <section id="projects" className="section-wrap">
      <p className="section-heading reveal">projects</p>
      {list.map((p) => (
        <article key={`${p.source}-${p.slug}`} className="project-card project-card-reveal">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <p className="project-name">{p.name}</p>
            {typeof p.stars === "number" ? (
              <span className="project-stars" aria-label={`${p.stars} estrellas`}>
                ★{p.stars}
              </span>
            ) : null}
          </div>
          <p className="project-desc">{p.description}</p>
          <div className="project-meta">
            {p.language ? <span className="project-lang">{p.language}</span> : null}
            <div className="project-link-row">
              {p.liveUrl ? (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  aria-label={`Visitar sitio de ${p.name}`}
                >
                  sitio →
                </a>
              ) : null}
              {p.githubUrl ? (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`project-link${p.liveUrl ? " subtle" : ""}`}
                  aria-label={`Ver ${p.name} en GitHub`}
                >
                  código →
                </a>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
