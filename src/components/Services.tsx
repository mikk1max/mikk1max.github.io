"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Dict } from "@/content/en";
import { Reveal } from "./Reveal";

export function Services({ dict }: { dict: Dict }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  return (
    <section id="services" className="section tone-ink services" aria-labelledby="services-title">
      <div className="wrap split">
        <div className="split-side">
          <Reveal as="h2" className="section-title">
            <span id="services-title">{dict.services.title}</span>
          </Reveal>
        </div>
        <ul className="acc">
          {dict.services.items.map((s, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={s.name} className={`acc-item${isOpen ? " is-open" : ""}`} delay={i * 0.06}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`svc-${i}`}
                    id={`svc-btn-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{s.name}</span>
                    <span className="acc-icon" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`svc-${i}`}
                      role="region"
                      aria-labelledby={`svc-btn-${i}`}
                      className="acc-panel"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                      <div className="acc-inner">
                        <p>{s.text}</p>
                        <p className="tags">{s.tags.join("  ·  ")}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
