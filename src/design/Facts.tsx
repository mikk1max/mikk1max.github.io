"use client";

import { motion } from "motion/react";
import type { Dict } from "@/content/en";
import { projectKinds, projects, type Lang, type ProjectKind } from "@/content/site";
import { extra } from "./copy";
import { Counter, EASE } from "./primitives";
import { useReduce } from "./hooks";

// The project list listens for this to switch its filter (see ProjectIndex).
export const FILTER_EVENT = "db:filter";

// Everything here is counted from the project data, so the band changes when a project is added.
const first = Math.min(...projects.map((p) => parseInt(p.year, 10)));
const ordered = projectKinds.flatMap((k) => projects.filter((p) => p.kind === k));
const live = projects.filter((p) => p.status === "live").length;

export function Facts({ dict, lang }: { dict: Dict; lang: Lang }) {
  const reduce = useReduce();
  const x = extra[lang];
  const lab = dict.projects.labels;
  const show = (k: ProjectKind) => {
    window.dispatchEvent(new CustomEvent(FILTER_EVENT, { detail: k }));
    document.getElementById("projects")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  return (
    <section className="db-band is-ink db-tally" aria-labelledby="tally-title">
      <h2 id="tally-title" className="db-tally-line">
        <Counter value={projects.length} className="db-tally-n" /> {x.projectWord(projects.length)} <span className="db-tally-since">{x.since(String(first))}</span>
      </h2>
      <ol className="db-units" aria-hidden="true" style={{ ["--n" as string]: ordered.length }}>
        {ordered.map((p, i) => (
          <motion.li
            key={p.id}
            data-kind={p.kind}
            className={p.status === "live" ? "is-live" : undefined}
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.03 }}
          />
        ))}
      </ol>
      <ul className="db-tally-legend">
        {projectKinds.map((k) => {
          const n = projects.filter((p) => p.kind === k).length;
          return (
            <li key={k}>
              <button type="button" className="db-key" data-kind={k} onClick={() => show(k)}>
                <i aria-hidden="true" />
                <Counter value={n} />
                <span>{lab.kinds[k]}</span>
                <span className="db-sr"> ({x.showInList})</span>
              </button>
            </li>
          );
        })}
        <li>
          <p className="db-key is-live">
            <i aria-hidden="true" />
            <Counter value={live} />
            <span>{lab.status.live}</span>
          </p>
        </li>
      </ul>
    </section>
  );
}
