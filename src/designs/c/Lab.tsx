"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { demoData, flagship, projectById } from "@/content/site";
import { Viewer } from "@/components/Viewer";
import type { CStrings } from "./strings";

export function Lab({ dict, s }: { dict: Dict; s: CStrings }) {
  const [sel, setSel] = useState<string>(flagship[0]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const ids = flagship as readonly string[];

  const onKey = (e: React.KeyboardEvent) => {
    const i = ids.indexOf(sel);
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % ids.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + ids.length) % ids.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = ids.length - 1;
    else return;
    e.preventDefault();
    setSel(ids[n]);
    tabs.current[n]?.focus();
  };

  const w = dict.work.items[sel as keyof typeof dict.work.items];
  const p = projectById(sel);
  const note = (demoData as readonly string[]).includes(sel) ? dict.ui.demoNote : dict.ui.screenNote;
  const host = p.url ? new URL(p.url).host : "";

  return (
    <section className="sec" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="work-h">{dict.work.title}</h2>
          <p>{dict.work.intro}</p>
        </header>
        <div className="lab">
          <div className="lab-list" role="tablist" aria-orientation="vertical" aria-label={dict.work.title} onKeyDown={onKey}>
            {ids.map((id, i) => {
              const it = dict.work.items[id as keyof typeof dict.work.items];
              const pr = projectById(id);
              const on = id === sel;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`lab-t-${id}`}
                  aria-selected={on}
                  aria-controls="lab-panel"
                  tabIndex={on ? 0 : -1}
                  className="lab-row"
                  onClick={() => setSel(id)}
                >
                  {on && <motion.span layoutId="lab-ind" className="lab-ind" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                  <span className="lab-name">{it.name}</span>
                  <span className="lab-meta">
                    <span className="mono">{pr.year}</span>
                    <span>{it.role}</span>
                    {pr.status === "building" && <span className="tag-dev">{dict.ui.soon}</span>}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="lab-main" role="tabpanel" id="lab-panel" aria-labelledby={`lab-t-${sel}`} tabIndex={-1}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={sel}
                initial={{ opacity: 0, x: 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.26, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <div className="lab-bar">
                  <span className="mono lab-host">{host}</span>
                  {p.url && (
                    <a className="lab-visit" href={p.url} target="_blank" rel="noopener noreferrer">
                      {dict.ui.visit}
                      <span className="sr"> ({w.name})</span>
                    </a>
                  )}
                </div>
                <div className="lab-stage">
                  <Viewer id={sel} alt={`${w.name}: ${note.toLowerCase()}`} note={note} labels={dict.ui.viewer} />
                </div>
                <div className="lab-copy">
                  <div>
                    <h3>{w.name}</h3>
                    <p className="lab-kicker">{w.kicker}</p>
                    <p className="lab-body">{w.body}</p>
                  </div>
                  <dl className="lab-facts">
                    <div>
                      <dt>{s.labRole}</dt>
                      <dd>{w.role}</dd>
                    </div>
                    <div>
                      <dt>{s.labYear}</dt>
                      <dd className="mono">{p.year}</dd>
                    </div>
                    <div>
                      <dt>{s.labStack}</dt>
                      <dd className="mono">{p.stack.join(", ")}</dd>
                    </div>
                  </dl>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
