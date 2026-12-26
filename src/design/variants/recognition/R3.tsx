"use client";

import { Rise, Split, SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { DocLink, filesOf, Scan, splitWhen, type Item } from "./shared";

// Ledger: the year is the headline. On wide screens it stays pinned while its entries pass by;
// entries from the same year share one year, so the list can grow without repeating it.
export function R3({ dict, lang }: VariantProps) {
  const r = dict.awards;
  const years: { year: string; items: Item[] }[] = [];
  for (const e of r.items) {
    const { year } = splitWhen(e.when);
    const last = years[years.length - 1];
    if (last && last.year === year) last.items.push(e);
    else years.push({ year, items: [e] });
  }
  return (
    <section id="awards" className="db-section" aria-labelledby="awards-title">
      <SectionHead id="awards" title={r.title} />
      <div className="rc3">
        {years.map((g) => (
          <div key={g.year + g.items[0].id} className="rc3-year">
            <div className="rc3-num">
              <Split as="p" text={g.year} className="rc3-digits" />
            </div>
            <ul className="rc3-list">
              {g.items.map((e, i) => {
                const f = filesOf(e.id);
                const { month } = splitWhen(e.when);
                return (
                  <li key={e.id} className={`rc3-item${f.image ? " has-scan" : ""}`}>
                    <Rise delay={i * 0.08} className="rc3-body">
                      <p className="rc3-meta">
                        <span>{e.kind}</span>
                        {month ? <span className="rc3-month">{month}</span> : null}
                        <span className="db-sr">{g.year}</span>
                      </p>
                      <h3 className="rc3-name">{e.name}</h3>
                      <p className="rc3-detail">{e.detail}</p>
                      <DocLink item={e} dict={dict} lang={lang} />
                    </Rise>
                    {f.image ? (
                      <span className="rc3-scan">
                        <Scan src={f.image} name={e.name} lang={lang} sizes="(min-width: 900px) 11rem, 7rem" />
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
