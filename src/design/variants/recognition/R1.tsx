"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { DocLink, filesOf, Scan, splitWhen } from "./shared";

// Exhibit: every document hangs on its own mat, large, with a small wall label beside it.
// Entries alternate sides, so a third or fifth one keeps the rhythm.
export function R1({ dict, lang }: VariantProps) {
  const r = dict.awards;
  const reduce = useReducedMotion();
  return (
    <section id="awards" className="db-section" aria-labelledby="awards-title">
      <SectionHead id="awards" title={r.title} />
      <ul className="rc1">
        {r.items.map((e) => {
          const f = filesOf(e.id);
          return (
            <li key={e.id} className="rc1-item">
              <div className="rc1-mat">
                {f.image ? (
                  <motion.div
                    className="rc1-frame"
                    initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
                    whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                    transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
                  >
                    <Scan src={f.image} name={e.name} lang={lang} sizes="(min-width: 900px) 26rem, 70vw" />
                  </motion.div>
                ) : (
                  <span className="rc1-empty" aria-hidden="true">
                    {splitWhen(e.when).year || e.kind}
                  </span>
                )}
              </div>
              <div className="rc1-label">
                <h3 className="rc1-name">{e.name}</h3>
                <p className="rc1-detail">{e.detail}</p>
                <p className="rc1-meta">
                  {e.kind}, {e.when}
                </p>
                <DocLink item={e} dict={dict} lang={lang} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
