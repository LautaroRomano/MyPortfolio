import { heroSkillsPreview as skills } from "@/content/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="section-wrap">
      <p className="section-heading reveal">skills_and_tools</p>
      <div className="reveal">
        {skills.map((s) => (
          <span key={s} className="skill-badge skill-badge-reveal">
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
