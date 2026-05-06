import { bio } from "@/content/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="section-wrap">
      <p className="section-heading reveal">about_me</p>
      <p className="about-text reveal">{bio}</p>
    </section>
  );
}
