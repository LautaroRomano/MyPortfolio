import { education } from "@/content/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="section-wrap">
      <p className="section-label reveal">Background</p>
      <h2 className="section-title reveal">Education &amp; Certifications</h2>

      <div className="education-grid reveal">
        {education.map((e) => (
          <article key={`${e.year}-${e.title}`} className="card-panel">
            <div className="edu-year">{e.year}</div>
            <h3 className="edu-title">{e.title}</h3>
            <p className="edu-sub">{e.subtitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
