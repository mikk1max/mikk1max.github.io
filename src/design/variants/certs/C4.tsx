"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { certStrings } from "./strings";
import { CertHeading, DocOrCover, Links, useCerts, yearOf, type CertProps } from "./shared";

// Shelf: compact cards in columns, a small document on the left of each. A row of year filters
// above narrows the shelf once there are entries from several years.
export function C4(props: CertProps) {
  const { dict, lang } = props;
  const t = certStrings[lang];
  const { list, files } = useCerts(props);
  const reduce = useReducedMotion();
  const [year, setYear] = useState<string | null>(null);

  const years: { y: string; n: number }[] = [];
  list.forEach((e) => {
    const y = yearOf(e.when);
    const hit = years.find((x) => x.y === y);
    if (hit) hit.n += 1;
    else years.push({ y, n: 1 });
  });
  const shown = year ? list.filter((e) => yearOf(e.when) === year) : list;
  const filters = [{ y: null as string | null, label: t.all, n: list.length }, ...years.map((x) => ({ y: x.y as string | null, label: x.y, n: x.n }))];

  return (
    <div className="db-edu-block">
      <CertHeading dict={dict} />
      {years.length > 1 ? (
        <div className="ce4-filters" role="group" aria-label={t.byYear}>
          {filters.map((f) => (
            <button key={f.label} type="button" className="ce4-chip" aria-pressed={year === f.y} onClick={() => setYear(f.y)}>
              {f.label}
              <span className="ce4-count">{f.n}</span>
            </button>
          ))}
        </div>
      ) : null}
      <ul className="ce4" aria-labelledby="edu-cert">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((e) => {
            const c = files[e.id];
            return (
              <motion.li
                key={e.id}
                layout={!reduce}
                className="ce4-item"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: reduce ? 0.1 : 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <span className="ce4-doc">
                  <DocOrCover e={e} c={c} />
                </span>
                <span className="ce4-text">
                  <span className="ce4-when">{e.when}</span>
                  <span className="ce4-name">{e.name}</span>
                  <span className="ce4-who">{e.detail}</span>
                  <Links c={c} dict={dict} name={e.name} className="ce4-links" />
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
