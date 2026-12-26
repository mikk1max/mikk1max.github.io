"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { DocLink, filesOf, Scan } from "./shared";

const PREVIEW_W = 240; // px, matches .rc2-float width
const PREVIEW_H = Math.round(PREVIEW_W * 1.414);

// Index: a plain two-line list set large. With a mouse the scan floats next to the cursor while
// a row is hovered; on touch screens a small scan sits at the end of the row instead.
export function R2({ dict, lang }: VariantProps) {
  const r = dict.awards;
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 380, damping: 34, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 380, damping: 34, mass: 0.6 });
  const fine = useRef<boolean | null>(null);

  const canFloat = () => {
    if (fine.current === null) fine.current = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)").matches;
    return fine.current;
  };
  // Keeps the preview inside the window: right of the cursor, or left of it near the edge.
  const place = (cx: number, cy: number, jump: boolean) => {
    const gap = 28;
    const nx = cx + gap + PREVIEW_W > window.innerWidth - 12 ? cx - gap - PREVIEW_W : cx + gap;
    const ny = Math.min(Math.max(cy - PREVIEW_H / 2, 12), window.innerHeight - PREVIEW_H - 12);
    if (jump || reduce) {
      x.jump(nx);
      y.jump(ny);
    } else {
      x.set(nx);
      y.set(ny);
    }
  };

  const current = active ? r.items.find((e) => e.id === active) : undefined;
  const currentImage = current ? filesOf(current.id).image : undefined;

  return (
    <section id="awards" className="db-section" aria-labelledby="awards-title">
      <SectionHead id="awards" title={r.title} />
      <ul className="rc2" onMouseLeave={() => setActive(null)}>
        {r.items.map((e) => {
          const f = filesOf(e.id);
          return (
            <li
              key={e.id}
              className={`rc2-row${active === e.id ? " is-on" : ""}`}
              onMouseEnter={(ev) => {
                if (!canFloat()) return;
                place(ev.clientX, ev.clientY, active === null);
                setActive(e.id);
              }}
              onMouseMove={(ev) => {
                if (canFloat()) place(ev.clientX, ev.clientY, false);
              }}
              onFocus={(ev) => {
                if (!canFloat()) return;
                const b = (ev.currentTarget as HTMLElement).getBoundingClientRect();
                place(b.left + b.width * 0.45, b.top + b.height / 2, true);
                setActive(e.id);
              }}
              onBlur={() => setActive(null)}
            >
              <div className="rc2-text">
                <h3 className="rc2-name">{e.name}</h3>
                <p className="rc2-detail">
                  {e.detail}
                  <span className="rc2-dot" aria-hidden="true">
                    {" "}
                    /{" "}
                  </span>
                  <span className="db-sr">, </span>
                  {e.when}
                </p>
              </div>
              <div className="rc2-side">
                <p className="rc2-kind">{e.kind}</p>
                <DocLink item={e} dict={dict} lang={lang} />
              </div>
              {f.image ? (
                <span className="rc2-thumb">
                  <Scan src={f.image} name={e.name} lang={lang} sizes="5rem" />
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
      <motion.div className="rc2-float" aria-hidden="true" style={{ x: sx, y: sy }}>
        <AnimatePresence>
          {current && currentImage ? (
            <motion.span
              key={current.id}
              className="rc2-float-in"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.86, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              transition={{ duration: reduce ? 0.12 : 0.32, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {/* a decorative copy: the row itself names the document */}
              <Image src={currentImage} alt="" width={990} height={1400} sizes="15rem" draggable={false} />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
