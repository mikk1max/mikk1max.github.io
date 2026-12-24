"use client";

import { cubicBezier, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useMemo, useRef } from "react";
import type { Dict } from "@/content/en";
import { demoData, flagship, projectById, type FlagshipId } from "@/content/site";
import { Viewer } from "@/components/Viewer";
import { useMedia } from "./hooks";
import { SectionHead } from "./primitives";

const HOLD = 0.34; // share of each step during which a panel rests
const END = 0.93; // the last panel is reached at this share of the pinned scroll

export function Work({ dict }: { dict: Dict }) {
  const n = flagship.length;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const wide = useMedia("(min-width: 900px)");
  const pinned = wide && !reduce;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const [inputs, outputs] = useMemo(() => {
    const step = END / (n - 1);
    const i: number[] = [];
    const o: string[] = [];
    for (let k = 0; k < n; k++) {
      const arrive = k * step;
      i.push(arrive);
      o.push(`${(-k / n) * 100}%`);
      if (k < n - 1) {
        i.push(arrive + step * HOLD);
        o.push(`${(-k / n) * 100}%`);
      }
    }
    i.push(1);
    o.push(`${(-(n - 1) / n) * 100}%`);
    return [i, o];
  }, [n]);

  const x = useTransform(scrollYProgress, inputs, outputs, { ease: cubicBezier(0.7, 0, 0.25, 1) });
  const line = useTransform(scrollYProgress, [0, END], [0, 1], { clamp: true });

  // Keyboard users tabbing into an off-screen panel pull the page to it.
  const focusPanel = (index: number) => {
    if (!pinned || !ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    const range = ref.current.offsetHeight - window.innerHeight;
    const target = top + (index / (n - 1)) * END * range + 2;
    if (Math.abs(window.scrollY - target) > 4) window.scrollTo({ top: target, behavior: "auto" });
  };

  return (
    <section id="work" className="db-section" aria-labelledby="work-title">
      <SectionHead id="work" title={dict.work.title} intro={dict.work.intro} />
      <div ref={ref} className={`db-pin${pinned ? " is-pinned" : ""}`} style={{ ["--n" as string]: n }}>
        <div className="db-pin-frame">
          <div className="db-pin-bar" aria-hidden="true">
            <span className="db-pin-line">
              <motion.i style={{ scaleX: pinned ? line : 1 }} />
            </span>
          </div>
          <motion.ul className="db-track" style={pinned ? { x } : undefined}>
            {flagship.map((id, idx) => (
              <Panel key={id} id={id} dict={dict} onFocus={() => focusPanel(idx)} />
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function Panel({ id, dict, onFocus }: { id: FlagshipId; dict: Dict; onFocus: () => void }) {
  const t = dict.work.items[id];
  const p = projectById(id);
  const note = (demoData as readonly string[]).includes(id) ? dict.ui.demoNote : dict.ui.screenNote;
  return (
    <li className="db-panel" onFocusCapture={onFocus}>
      <div className="db-panel-text">
        <h3 className="db-panel-name">{t.name}</h3>
        <p className="db-panel-kick">{t.kicker}</p>
        <p className="db-panel-body">{t.body}</p>
        <p className="db-panel-meta">
          <span>{t.role}</span>
          <span>{p.stack.join(", ")}</span>
          {p.status === "building" ? <span className="db-tag">{dict.ui.soon}</span> : null}
        </p>
        {p.url ? (
          <a className="db-link" href={p.url} target="_blank" rel="noopener noreferrer">
            {dict.ui.visit}
            <span className="db-sr"> ({t.name})</span>
          </a>
        ) : null}
      </div>
      <div className="db-panel-view">
        <Viewer id={id} alt={`${t.name}: ${note.toLowerCase()}`} note={note} labels={dict.ui.viewer} />
      </div>
    </li>
  );
}
