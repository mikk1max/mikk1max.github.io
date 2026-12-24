import type { Dict } from "@/content/en";
import { Reveal } from "./Reveal";

export function Education({ dict }: { dict: Dict }) {
  return (
    <section id="education" className="section tone-paper2 education" aria-labelledby="edu-title">
      <div className="wrap split">
        <div className="split-side">
          <Reveal as="h2" className="section-title">
            <span id="edu-title">{dict.education.title}</span>
          </Reveal>
        </div>
        <div>
          <ul className="edu">
            {dict.education.items.map((e, i) => (
              <Reveal as="li" key={e.name + e.detail} delay={i * 0.04} y={16}>
                <span className="edu-when">{e.when}</span>
                <span>
                  <strong>{e.name}</strong>
                  <span className="edu-detail">{e.detail}</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <p className="edu-note">{dict.education.languages}</p>
          <p className="edu-note">{dict.education.publication}</p>
        </div>
      </div>
    </section>
  );
}
