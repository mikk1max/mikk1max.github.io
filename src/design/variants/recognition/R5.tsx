"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { DocLink, filesOf, Scan } from "./shared";

// Running text: each entry is one sentence set in display type, with its scan sitting inside the
// line like a word. A new entry is one more sentence, so the list never needs a new layout.
export function R5({ dict, lang }: VariantProps) {
  const r = dict.awards;
  const reduce = useReducedMotion();
  return (
    <section id="awards" className="db-section" aria-labelledby="awards-title">
      <SectionHead id="awards" title={r.title} />
      <ul className="rc5">
        {r.items.map((e, i) => {
          const f = filesOf(e.id);
          return (
            <li key={e.id} className="rc5-item">
              <div className="rc5-line">
                <span className="rc5-kind">{e.kind}</span> <h3 className="rc5-name">{e.name}</h3>
                {f.image ? (
                  <>
                    {" "}
                    <motion.span
                      className="rc5-scan"
                      style={{ rotate: i % 2 ? 3 : -3 }}
                      initial={reduce ? false : { scale: 0.2, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.25 }}
                    >
                      <Scan src={f.image} name={e.name} lang={lang} sizes="7rem" decorative />
                    </motion.span>
                  </>
                ) : null}{" "}
                <span className="rc5-rest">
                  {e.detail}, {e.when}
                </span>
              </div>
              <DocLink item={e} dict={dict} lang={lang} className="db-link rc5-link" />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
