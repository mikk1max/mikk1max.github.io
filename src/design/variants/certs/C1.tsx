"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Rule } from "../../primitives";
import { CertHeading, DocOrCover, Links, Thumb, useCerts, yearOf, type Cert, type CertProps } from "./shared";

// Ledger: one compact line per certificate, grouped under the year in big type. On wide screens a
// sticky pane beside the list shows the document of the line under the pointer or keyboard focus.
export function C1(props: CertProps) {
  const { dict } = props;
  const { list, files } = useCerts(props);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const groups: { year: string; rows: { e: Cert; i: number }[] }[] = [];
  list.forEach((e, i) => {
    const y = yearOf(e.when);
    const g = groups[groups.length - 1];
    if (g && g.year === y) g.rows.push({ e, i });
    else groups.push({ year: y, rows: [{ e, i }] });
  });

  const cur = list[active] ?? list[0];
  const curFile = cur ? files[cur.id] : undefined;

  return (
    <div className="db-edu-block">
      <CertHeading dict={dict} />
      <div className="ce1">
        <div className="ce1-list">
          {groups.map((g) => (
            <section key={g.year} className="ce1-group" aria-label={g.year}>
              <Rule />
              <p className="ce1-year" aria-hidden="true">
                {g.year}
              </p>
              <ul className="ce1-rows">
                {g.rows.map(({ e, i }) => {
                  const c = files[e.id];
                  return (
                    <li
                      key={e.id}
                      className={`ce1-row${i === active ? " is-on" : ""}`}
                      onPointerEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                    >
                      <span className="ce1-mini">{c?.image ? <Thumb c={c} /> : null}</span>
                      <span className="ce1-text">
                        <span className="ce1-name">{e.name}</span>
                        <span className="ce1-who">{e.detail}</span>
                      </span>
                      <span className="ce1-when">{e.when}</span>
                      <Links c={c} dict={dict} name={e.name} className="ce1-links" />
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <div className="ce1-pane" aria-hidden="true">
          <div className="ce1-stage">
            <AnimatePresence mode="popLayout" initial={false}>
              {cur ? (
                <motion.div
                  key={cur.id}
                  className="ce1-doc"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reduce ? 0.12 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <DocOrCover e={cur} c={curFile} />
                  <p className="ce1-cap">
                    {cur.when} · {cur.detail}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
