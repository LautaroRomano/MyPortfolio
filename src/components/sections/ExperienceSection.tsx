import { experience } from "@/content/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-wrap">
      <p className="section-label reveal">Career</p>
      <h2 className="section-title reveal">Work Experience</h2>

      <div className="timeline reveal">
        {experience.map((item) => (
          <div key={`${item.company}-${item.title}`} className="timeline-item">
            <div className="timeline-node" aria-hidden />
            <div className="timeline-head">
              <span className="timeline-role">{item.title}</span>
              <span className="timeline-co">{item.company}</span>
              <span className="timeline-when">{item.period}</span>
            </div>
            <ul className="timeline-list">
              {item.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
