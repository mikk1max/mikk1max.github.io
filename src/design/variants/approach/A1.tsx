"use client";

import { motion, useReducedMotion } from "motion/react";
import { Rise, Rule, SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { EASE, ProofName, proofOf, t, useProject } from "./shared";

// Two sides of one sentence: the roles I take on alone, and the roles inside a team.
// Everything is on the page at once; nothing has to be clicked to be read.
const SIDES = [
  { key: "solo", roles: [0, 2] },
  { key: "team", roles: [1, 3] },
] as const;

export function A1({ dict, lang }: VariantProps) {
  const a = dict.approach;
  const s = t(lang);
  const reduce = useReducedMotion();
  const { show, dialog } = useProject(dict);
  return (
    <section id="approach" className="db-section ap1" aria-labelledby="approach-title">
      <SectionHead id="approach" title={a.title} intro={a.intro} />
      <div className="ap1-split">
        <motion.span
          aria-hidden="true"
          className="ap1-axis"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.2, ease: EASE }}
        />
        {SIDES.map((side, n) => (
          <div key={side.key} className="ap1-side">
            <Rise delay={n * 0.12}>
              <h3 className="ap1-side-name">{side.key === "solo" ? s.solo : s.team}</h3>
            </Rise>
            <ul className="ap1-roles">
              {side.roles.map((k, i) => {
                const r = a.roles[k];
                const proof = proofOf(dict, k);
                return (
                  <li key={r.name} className="ap1-role">
                    <Rule delay={0.1 + i * 0.1} />
                    <Rise delay={0.15 + n * 0.12 + i * 0.08}>
                      <h4 className="ap1-role-name">{r.name}</h4>
                      <p className="ap1-text">{r.text}</p>
                      <p className="ap1-proof">
                        <span className="ap1-proof-label">{a.proofLabel}</span>{" "}
                        {proof.map((p, j) => (
                          <span key={p.label}>
                            <ProofName item={p} show={show} className="ap1-proof-name" />
                            {j < proof.length - 1 ? ", " : ""}
                          </span>
                        ))}
                      </p>
                    </Rise>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      {dialog}
    </section>
  );
}
