"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { DEVICE, ProofName, proofOf, Shot, t, useProject } from "./shared";

// One sentence with a slot in it. The role word rolls like a counter; the proof under it is the
// real work, as screens.
export function A2({ dict, lang }: VariantProps) {
  const a = dict.approach;
  const s = t(lang);
  const reduce = useReducedMotion();
  const { show, dialog } = useProject(dict);
  const n = a.roles.length;
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (to: number) => {
    const next = (to + n) % n;
    if (next === i) return;
    setDir(to > i ? 1 : -1);
    setI(next);
  };

  return (
    <section id="approach" className="db-section ap2" aria-labelledby="approach-title">
      <SectionHead id="approach" title={a.title} intro={a.intro} />
      <div className="ap2-wrap">
        <p className="ap2-lead" aria-hidden="true">
          {s.lead}
        </p>
        <button type="button" className="ap2-slot" onClick={() => go(i + 1)} aria-label={`${s.lead} ${a.roles[i].name}. ${s.next}`}>
          {/* Every name is laid out invisibly so the slot keeps the height of the longest one. */}
          {a.roles.map((r) => (
            <span key={r.name} className="ap2-ghost" aria-hidden="true">
              {r.name}
            </span>
          ))}
          <AnimatePresence initial={false} custom={dir}>
            <motion.span
              key={i}
              className="ap2-word"
              custom={dir}
              variants={{
                enter: (d: number) => ({ y: d > 0 ? "105%" : "-105%" }),
                at: { y: "0%" },
                leave: (d: number) => ({ y: d > 0 ? "-105%" : "105%" }),
              }}
              initial={reduce ? false : "enter"}
              animate="at"
              exit={reduce ? undefined : "leave"}
              transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            >
              {a.roles[i].name}
            </motion.span>
          </AnimatePresence>
        </button>

        <div className="ap2-pick" role="group" aria-label={s.pick}>
          {a.roles.map((r, k) => (
            <button key={r.name} type="button" aria-pressed={k === i} className="ap2-opt" onClick={() => go(k)}>
              {r.name}
            </button>
          ))}
        </div>

        {/* All four bodies share one grid cell, so switching never changes the height of the page. */}
        <div className="ap2-bodies" aria-live="polite">
          {a.roles.map((r, k) => {
            const on = k === i;
            const proof = proofOf(dict, k);
            return (
              <div key={r.name} className={`ap2-body${on ? " is-on" : ""}`} aria-hidden={!on} inert={!on}>
                <p className="ap2-text">{r.text}</p>
                <div className="ap2-proof">
                  <p className="ap2-proof-label">{a.proofLabel}</p>
                  <ul className="ap2-tiles">
                    {proof.map((p, j) => (
                      <li key={p.label} className="ap2-tile" style={{ ["--j" as string]: j }} data-device={p.id ? DEVICE[p.id] : "none"}>
                        <ProofName item={p} show={show} className="ap2-tile-in">
                          {p.id ? <Shot id={p.id} sizes="(max-width: 900px) 50vw, 20rem" className="ap2-shot" /> : null}
                          <span className="ap2-tile-name">{p.label}</span>
                        </ProofName>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {dialog}
    </section>
  );
}
