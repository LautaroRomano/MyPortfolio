import { nowCards } from "@/content/portfolio";

export function NowSection() {
  return (
    <section id="now" className="section-wrap section-wrap--muted">
      <p className="section-label reveal">Current Status</p>
      <h2 className="section-title reveal">What I&apos;m doing now</h2>

      <div className="card-grid reveal">
        {nowCards.map((c) => (
          <div
            key={c.label}
            className={`card-panel${c.emphasized ? " card-panel--accent" : ""}`}
          >
            <div
              className={`card-kicker${c.emphasized ? " card-kicker--accent" : ""}`}
            >
              {c.label}
            </div>
            <p className="card-body">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
