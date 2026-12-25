"use client";

import { useWs } from "./model";
import { Head, Section } from "./ui";

// How I work: four roles on a hairline grid, each with the projects it was proven on as a code comment.
export function Approach() {
  const { dict } = useWs();
  const a = dict.approach;
  return (
    <Section id="approach">
      <Head id="approach" title={a.title} intro={a.intro} />
      <ul className="d1-roles ln">
        {a.roles.map((r) => (
          <li key={r.name} className="d1-role">
            <h3 className="d1-h3">{r.name}</h3>
            <p className="d1-body">{r.text}</p>
            <p className="d1-comment">
              <span aria-hidden="true">{"// "}</span>
              {a.proofLabel}: {r.proof}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// Services: what you can hire him for, one row each.
export function Services() {
  const { dict } = useWs();
  return (
    <Section id="services">
      <Head id="services" title={dict.services.title} />
      <ul className="d1-services">
        {dict.services.items.map((x) => (
          <li key={x.name} className="d1-service">
            <h3 className="d1-h3 ln">{x.name}</h3>
            <p className="d1-body">{x.text}</p>
            <p className="d1-tags">{x.tags.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// Experience as a history log: newest commit first, with ongoing roles on the live branch.
export function Experience() {
  const { dict } = useWs();
  return (
    <Section id="experience">
      <Head id="experience" title={dict.experience.title} />
      <ol className="d1-log">
        {dict.experience.items.map((x, k) => {
          const now = k < 2;
          return (
            <li key={x.role + x.when} className={`d1-commit${now ? " is-now" : ""}`}>
              <span className="d1-graph" aria-hidden="true">
                <b />
              </span>
              <p className="d1-commit-meta ln">
                <span className="d1-commit-when">{x.when}</span>
                <span>{x.where}</span>
              </p>
              <h3 className="d1-h3 d1-commit-role">
                {x.role}
                <span className="d1-commit-org">{x.org}</span>
              </h3>
              <p className="d1-body">{x.text}</p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

// Recommendations as a review thread.
export function Proof() {
  const { dict } = useWs();
  return (
    <Section id="proof">
      <Head id="proof" title={dict.proof.title} />
      <ol className="d1-thread">
        {dict.proof.items.map((x) => (
          <li key={x.name} className="d1-review">
            <span className="d1-avatar" aria-hidden="true">
              {x.name
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </span>
            <article className="d1-review-box">
              <header className="d1-review-head">
                <p className="d1-review-name">{x.name}</p>
                <p className="d1-review-role">{x.role}</p>
                <p className="d1-review-rel">{x.relation}</p>
              </header>
              <blockquote className="d1-review-body">
                <p className="d1-quote ln">{x.quote}</p>
                <p className="d1-body">{x.text}</p>
              </blockquote>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
