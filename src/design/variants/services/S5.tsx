"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { serviceTech, techName } from "./data";
import { EASE, Proof, useDialog, useSpot } from "./shared";
import { strings } from "./strings";

// "Poster": the four services as a stack of very large names, one opened at a time. One soft
// light lies behind the whole stack and follows the pointer across every row and the open panel.
export function S5({ dict, lang }: VariantProps) {
  const t = strings[lang];
  const items = dict.services.items;
  const reduce = useReducedMotion();
  const [openK, setOpenK] = useState<number | null>(0);
  const { ref, handlers } = useSpot<HTMLDivElement>("sv5");
  const { open, node } = useDialog(dict);

  return (
    <section id="services" className="db-section sv5" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} />
      <div ref={ref} className="sv5-list" {...handlers}>
        <div className="sv5-wash" aria-hidden="true" />
        <ul>
          {items.map((s, k) => {
            const on = openK === k;
            return (
              <motion.li key={s.name} className={`sv5-item${on ? " is-open" : ""}`} layout={reduce ? false : "position"} transition={{ duration: 0.5, ease: EASE }}>
                <h3 className="sv5-h">
                  <button type="button" className="sv5-btn" id={`sv5-b-${k}`} aria-expanded={on} aria-controls={`sv5-p-${k}`} onClick={() => setOpenK(on ? null : k)}>
                    <span className="sv5-name">{s.name}</span>
                    <span className="sv5-peek" aria-hidden="true">
                      {serviceTech[k]
                        .slice(0, 3)
                        .map((x) => techName(x, lang))
                        .join(", ")}
                    </span>
                    <span className="sv5-plus" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on ? (
                    <motion.div
                      key="p"
                      id={`sv5-p-${k}`}
                      role="region"
                      aria-labelledby={`sv5-b-${k}`}
                      className="sv5-panel"
                      initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0 }}
                      animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
                      exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { clipPath: "inset(0 0 100% 0)", opacity: 0, transition: { duration: 0.25, ease: EASE } }}
                      transition={{ duration: 0.55, ease: EASE }}
                    >
                      <div className="sv5-copy">
                        <p className="sv5-text">{s.text}</p>
                        <Proof k={k} dict={dict} label={t.inPractice} open={open} />
                      </div>
                      <div className="sv5-tech">
                        <h4>{t.tech}</h4>
                        <ul>
                          {serviceTech[k].map((x) => (
                            <li key={x}>{techName(x, lang)}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
      {node}
    </section>
  );
}
