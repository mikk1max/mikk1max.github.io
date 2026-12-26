"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { serviceTech, techName } from "./data";
import { Proof, useDialog, useFine } from "./shared";
import { strings } from "./strings";

// "Spec sheet": the four services side by side as one comparison table, read across or down.
// A single band glides to the column under the pointer (or the one holding keyboard focus), so the
// highlight never breaks at a cell edge. Below 1000px the table becomes one block per service.
export function S4({ dict, lang }: VariantProps) {
  const t = strings[lang];
  const items = dict.services.items;
  const fine = useFine();
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [col, setCol] = useState<number | null>(null);
  const [geo, setGeo] = useState<{ left: number[]; width: number }>({ left: [], width: 0 });
  const x = useSpring(0, { stiffness: 320, damping: 34, mass: 0.6 });
  const { open, node } = useDialog(dict);

  // Column positions, measured from the header cells.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const ths = [...el.querySelectorAll<HTMLElement>("thead th")];
      if (!ths.length) return;
      setGeo({ left: ths.map((th) => th.getBoundingClientRect().left - box.left), width: ths[0].getBoundingClientRect().width });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (k: number | null) => {
    if (k === null) return setCol(null);
    const to = geo.left[k];
    if (to === undefined) return;
    // The first time the band appears it starts in place; after that it glides.
    if (col === null || reduce) x.jump(to);
    else x.set(to);
    setCol(k);
  };
  const fromTarget = (el: EventTarget) => {
    const cell = (el as HTMLElement).closest?.("td, th") as HTMLTableCellElement | null;
    return cell && cell.cellIndex > 0 ? cell.cellIndex - 1 : null;
  };

  return (
    <section id="services" className="db-section sv4" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} />
      <div
        ref={wrap}
        className="sv4-wrap"
        onPointerMove={(e) => {
          if (!fine || e.pointerType === "touch") return;
          const k = fromTarget(e.target);
          if (k !== null && k !== col) go(k);
        }}
        onPointerLeave={() => go(null)}
        onFocus={(e) => go(fromTarget(e.target))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) go(null);
        }}
      >
        <motion.div className="sv4-band" aria-hidden="true" style={{ x, width: geo.width }} data-on={col !== null ? "" : undefined} />
        <table className="sv4-table">
          <caption className="db-sr">{dict.services.title}</caption>
          <colgroup>
            <col className="sv4-col-label" />
            {items.map((s) => (
              <col key={s.name} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <td />
              {items.map((s, k) => (
                <th key={s.name} scope="col" data-on={col === k ? "" : undefined}>
                  <span className="sv4-name">{s.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t.get}</th>
              {items.map((s) => (
                <td key={s.name} className="sv4-text">
                  {s.text}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t.tech}</th>
              {items.map((s, k) => (
                <td key={s.name}>
                  <ul className="sv4-tech">
                    {serviceTech[k].map((x) => (
                      <li key={x}>{techName(x, lang)}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t.inPractice}</th>
              {items.map((s, k) => (
                <td key={s.name}>
                  <Proof k={k} dict={dict} label={t.inPractice} open={open} className="sv4-proof" />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="sv4-stack">
        {items.map((s, k) => (
          <li key={s.name} className="sv4-block">
            <h3 className="db-h3 sv4-block-name">{s.name}</h3>
            <dl>
              <div>
                <dt>{t.get}</dt>
                <dd>{s.text}</dd>
              </div>
              <div>
                <dt>{t.tech}</dt>
                <dd>
                  <ul className="sv4-tech is-inline">
                    {serviceTech[k].map((x) => (
                      <li key={x}>{techName(x, lang)}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>{t.inPractice}</dt>
                <dd>
                  <Proof k={k} dict={dict} label={t.inPractice} open={open} className="sv4-proof" />
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      {node}
    </section>
  );
}
