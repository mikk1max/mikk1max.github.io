"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useRef, useState } from "react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { DocLink, filesOf, Scan } from "./shared";

// Each sheet lies at its own small angle and height, so any number of them reads as a loose pile.
const TILT = [-4.5, 3.2, -1.8, 5, -3.4, 2.2];
const DROP = [0.6, 2.6, 0, 1.8, 0.9, 2.2]; // rem

const sheet: Variants = {
  away: (t: number) => ({ opacity: 0, y: 70, rotate: t * 2.6, scale: 1 }),
  rest: (t: number) => ({ opacity: 1, y: 0, rotate: t, scale: 1 }),
  lift: { opacity: 1, y: -18, rotate: 0, scale: 1.04 },
};

// Desk: the documents lie on a dark surface like papers on a table, with a legend beside it.
// Pointing at or focusing an entry in the legend lifts its sheet. Entries without a scan become
// a typeset sheet, so the pile keeps its shape.
export function R4({ dict, lang }: VariantProps) {
  const r = dict.awards;
  const reduce = useReducedMotion();
  const [active, setActiveRaw] = useState<string | null>(null);
  const [touched, setTouched] = useState(false); // after the first lift, sheets move without the entrance stagger
  const setActive = (id: string | null) => {
    setActiveRaw(id);
    if (id) setTouched(true);
  };
  const desk = useRef<HTMLDivElement>(null);
  const seen = useInView(desk, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <section id="awards" className="db-section" aria-labelledby="awards-title">
      <SectionHead id="awards" title={r.title} />
      <div className="rc4">
        <div ref={desk} className={`rc4-desk${active ? " has-active" : ""}`}>
          {r.items.map((e, i) => {
            const f = filesOf(e.id);
            const tilt = TILT[i % TILT.length];
            const on = active === e.id;
            return (
              <motion.div
                key={e.id}
                className={`rc4-sheet${on ? " is-on" : ""}`}
                style={{ zIndex: on ? 20 : i + 1, marginTop: `${DROP[i % DROP.length]}rem` }}
                custom={tilt}
                variants={sheet}
                initial={reduce ? "rest" : "away"}
                animate={!seen && !reduce ? "away" : on && !reduce ? "lift" : "rest"}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 22, delay: touched ? 0 : 0.08 * i }}
              >
                {f.image ? (
                  <Scan src={f.image} name={e.name} lang={lang} sizes="(min-width: 900px) 16rem, 42vw" />
                ) : (
                  <span className="rc4-blank" aria-hidden="true">
                    <span className="rc4-blank-name">{e.name}</span>
                    <span className="rc4-blank-detail">{e.detail}</span>
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
        <ul className="rc4-legend" onMouseLeave={() => setActive(null)}>
          {r.items.map((e) => (
            <li
              key={e.id}
              className={`rc4-entry${active === e.id ? " is-on" : ""}`}
              onMouseEnter={() => setActive(e.id)}
              onFocus={() => setActive(e.id)}
              onBlur={() => setActive(null)}
            >
              <h3 className="rc4-name">{e.name}</h3>
              <p className="rc4-detail">{e.detail}</p>
              <p className="rc4-meta">
                {e.kind}, {e.when}
              </p>
              <DocLink item={e} dict={dict} lang={lang} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
