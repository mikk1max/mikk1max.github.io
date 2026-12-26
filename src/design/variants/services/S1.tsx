"use client";

import { useEffect, useState } from "react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { serviceTech, techName } from "./data";
import { Proof, useDialog, useSpot } from "./shared";
import { strings } from "./strings";

type Line = { x: number; y: number; w: number; h: number };

// "Lit grid": the 2 by 2 matrix stays, but the light belongs to the whole block. One warm wash
// sits behind all four services and one copy of the grid lines, masked around the pointer, lies on
// top, so the light crosses from one service to the next without an edge.
export function S1({ dict, lang }: VariantProps) {
  const t = strings[lang];
  const { ref, fine, handlers } = useSpot<HTMLDivElement>("sv1");
  const [lines, setLines] = useState<Line[]>([]);
  const { open, node } = useDialog(dict);

  // The lit lines trace the real cell borders, measured again whenever the grid changes size.
  useEffect(() => {
    const el = ref.current;
    if (!el || !fine) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const out: Line[] = [];
      el.querySelectorAll<HTMLElement>(".sv1-cell").forEach((c) => {
        const r = c.getBoundingClientRect();
        const x = r.left - box.left;
        const y = r.top - box.top;
        out.push({ x, y, w: r.width, h: 1 });
        if (x > 1) out.push({ x, y, w: 1, h: r.height });
      });
      out.push({ x: 0, y: box.height - 1, w: box.width, h: 1 });
      setLines(out);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fine, ref]);

  return (
    <section id="services" className="db-section sv1" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} />
      <div ref={ref} className="sv1-grid" {...handlers}>
        <div className="sv1-wash" aria-hidden="true" />
        <ul className="sv1-cells">
          {dict.services.items.map((s, k) => (
            <li key={s.name} className="sv1-cell">
              <h3 className="db-h3 sv1-name">{s.name}</h3>
              <p className="sv1-text">{s.text}</p>
              <ul className="sv1-tech" aria-label={t.tech}>
                {serviceTech[k].map((x) => (
                  <li key={x}>{techName(x, lang)}</li>
                ))}
              </ul>
              <Proof k={k} dict={dict} label={t.inPractice} open={open} />
            </li>
          ))}
        </ul>
        {fine ? (
          <div className="sv1-lit" aria-hidden="true">
            {lines.map((l, i) => (
              <i key={i} style={{ left: l.x, top: l.y, width: l.w, height: l.h }} />
            ))}
          </div>
        ) : null}
      </div>
      {node}
    </section>
  );
}
