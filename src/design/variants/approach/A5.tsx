"use client";

import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { useRef, useState } from "react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { ProofName, proofOf, t, useProject } from "./shared";

// A box of index dividers: one card per role, each with its tab sticking out at its own place.
// Pull a tab and that card comes to the front; the front card can also be swiped away.
const STEP = 1; // rem each card behind sits higher than the one in front of it

export function A5({ dict, lang }: VariantProps) {
  const a = dict.approach;
  const s = t(lang);
  const reduce = useReducedMotion();
  const { show, dialog } = useProject(dict);
  const n = a.roles.length;
  const [front, setFront] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (to: number, focus = false) => {
    const k = (to + n) % n;
    setFront(k);
    if (focus) tabs.current[k]?.focus();
  };
  const onKey = (e: React.KeyboardEvent, k: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (e.key === "Home") return (e.preventDefault(), go(0, true));
    if (e.key === "End") return (e.preventDefault(), go(n - 1, true));
    if (!d) return;
    e.preventDefault();
    go(k + d, true);
  };
  // The card that comes to the front is pulled up out of the box first, then dropped in place.
  const lift = [null, `${-(n - 1) * STEP - 1.75}rem`, "0rem"] as unknown as string[];
  const place = (order: number) => (order === 0 && !reduce ? lift : `${-order * STEP}rem`);
  const move = (order: number) =>
    reduce ? { duration: 0 } : order === 0 ? { duration: 0.75, times: [0, 0.4, 1], ease: [0.55, 0, 0.2, 1] as const } : { type: "spring" as const, stiffness: 260, damping: 30 };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) go(front + (info.offset.x < 0 ? 1 : -1));
  };

  return (
    <section id="approach" className="db-section ap5" aria-labelledby="approach-title">
      <SectionHead id="approach" title={a.title} intro={a.intro} />
      <div className="ap5-wrap">
        <div className="ap5-deck" style={{ ["--n" as string]: n, ["--step" as string]: `${STEP}rem` }}>
          <div className="ap5-tabs" role="tablist" aria-label={s.pick}>
            {a.roles.map((r, k) => {
              const order = (k - front + n) % n;
              return (
                <motion.button
                  key={r.name}
                  ref={(el) => {
                    tabs.current[k] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`ap5-tab${k}`}
                  aria-selected={k === front}
                  aria-controls={`ap5-card${k}`}
                  tabIndex={k === front ? 0 : -1}
                  className="ap5-tab"
                  style={{ ["--k" as string]: k, zIndex: n - order }}
                  animate={{ y: place(order) }}
                  initial={false}
                  transition={move(order)}
                  onClick={() => go(k)}
                  onKeyDown={(e) => onKey(e, k)}
                >
                  {r.name}
                </motion.button>
              );
            })}
          </div>
          <div className="ap5-cards">
            {a.roles.map((r, k) => {
              const order = (k - front + n) % n;
              const on = order === 0;
              const proof = proofOf(dict, k);
              return (
                <motion.div
                  key={r.name}
                  id={`ap5-card${k}`}
                  role="tabpanel"
                  aria-labelledby={`ap5-tab${k}`}
                  aria-hidden={!on}
                  inert={!on}
                  className={`ap5-card${on ? " is-front" : order === 1 ? " is-next" : ""}`}
                  style={{ zIndex: n - order }}
                  initial={false}
                  animate={{ y: place(order) }}
                  transition={move(order)}
                  drag={on && !reduce ? "x" : false}
                  dragSnapToOrigin
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  whileDrag={{ rotate: -2, cursor: "grabbing" }}
                  onDragEnd={onDragEnd}
                >
                  <h3 className="ap5-name">{r.name}</h3>
                  <p className="ap5-text">{r.text}</p>
                  <div className="ap5-proof">
                    <p className="ap5-proof-label">{a.proofLabel}</p>
                    <ul>
                      {proof.map((p) => (
                        <li key={p.label}>
                          <ProofName item={p} show={show} className="ap5-proof-name" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="ap5-side">
          <div className="ap5-nav">
            <button type="button" className="ap5-step" onClick={() => go(front - 1)} aria-label={s.prev}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className="ap5-step" onClick={() => go(front + 1)} aria-label={s.next}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {dialog}
    </section>
  );
}
