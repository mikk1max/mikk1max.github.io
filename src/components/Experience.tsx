import type { Dict } from "@/content/en";
import { Reveal } from "./Reveal";

export function Experience({ dict }: { dict: Dict }) {
  return (
    <section id="experience" className="section experience" aria-labelledby="exp-title">
      <div className="wrap">
        <Reveal as="h2" className="section-title">
          <span id="exp-title">{dict.experience.title}</span>
        </Reveal>
        <ol className="timeline">
          {dict.experience.items.map((e, i) => (
            <Reveal as="li" key={e.role} className="job" delay={i * 0.06}>
              <p className="job-when">
                {e.when}
                <span>{e.where}</span>
              </p>
              <div>
                <h3>{e.role}</h3>
                <p className="job-org">{e.org}</p>
              </div>
              <p className="job-text">{e.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
