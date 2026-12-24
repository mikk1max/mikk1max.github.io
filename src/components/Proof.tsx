"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Dict } from "@/content/en";
import { Reveal } from "./Reveal";

export function Proof({ dict }: { dict: Dict }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const cur = dict.proof.items[i];
  return (
    <section id="proof" className="section proof" aria-labelledby="proof-title">
      <div className="wrap split">
        <div className="split-side">
          <Reveal as="h2" className="section-title">
            <span id="proof-title">{dict.proof.title}</span>
          </Reveal>
          <div className="tabs" role="tablist" aria-label={dict.proof.title}>
            {dict.proof.items.map((p, n) => (
              <button
                key={p.name}
                role="tab"
                id={`tab-${n}`}
                aria-selected={i === n}
                aria-controls="proof-panel"
                tabIndex={i === n ? 0 : -1}
                type="button"
                onClick={() => setI(n)}
                onKeyDown={(e) => {
                  const len = dict.proof.items.length;
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") setI((i + 1) % len);
                  if (e.key === "ArrowUp" || e.key === "ArrowLeft") setI((i + len - 1) % len);
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <div id="proof-panel" role="tabpanel" aria-labelledby={`tab-${i}`} className="quote-wrap" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={i}
              className="quote"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <p>{cur.text}</p>
              <footer>
                <strong>{cur.name}</strong>, {cur.role}. {cur.relation}.
              </footer>
            </motion.blockquote>
          </AnimatePresence>
          <p className="note">{dict.proof.note}</p>
        </div>
      </div>
    </section>
  );
}
