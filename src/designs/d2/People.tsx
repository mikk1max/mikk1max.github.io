"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { projectsUsing, stack, type Project } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import Image from "next/image";
import { Icon, SectionHead, Tile, useD2, useMedia } from "./ui";

// Experience: a horizontal track that snaps job by job.
export function Experience() {
  const { dict, s } = useD2();
  const track = useRef<HTMLOListElement>(null);
  const { scrollXProgress } = useScroll({ container: track });
  const bar = useSpring(scrollXProgress, { stiffness: 200, damping: 30 });
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(update, []);

  const step = (d: number) => {
    const el = track.current;
    if (!el) return;
    const item = el.querySelector("li");
    const w = item ? item.getBoundingClientRect().width + 12 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: d * w, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="experience" className="d2-section" aria-labelledby="experience-title">
      <SectionHead
        id="experience"
        title={dict.experience.title}
        aside={
          <div className="d2-track-ctrl">
            <button type="button" className="d2-icon-btn" onClick={() => step(-1)} disabled={edge.start} aria-label={s.back}>
              <Icon name="left" />
            </button>
            <button type="button" className="d2-icon-btn" onClick={() => step(1)} disabled={edge.end} aria-label={s.forward}>
              <Icon name="right" />
            </button>
          </div>
        }
      />
      <ol className="d2-track" ref={track} onScroll={update} tabIndex={0} aria-label={dict.experience.title}>
        {dict.experience.items.map((x, k) => (
          <Tile key={x.org + x.when} as="li" i={k} className={`d2-job${k === 0 ? " is-now" : ""}`}>
            <p className="d2-job-when">
              {k === 0 ? <i aria-hidden="true" /> : null}
              {x.when}
            </p>
            <h3 className="d2-h3 d2-job-role">{x.role}</h3>
            <p className="d2-job-org">
              {x.org} · {x.where}
            </p>
            <p className="d2-job-text">{x.text}</p>
          </Tile>
        ))}
      </ol>
      <div className="d2-track-bar" aria-hidden="true">
        <motion.i style={{ scaleX: bar }} />
      </div>
    </section>
  );
}

const names = (dict: ReturnType<typeof useD2>["dict"]) => dict.projects.items as Record<string, { name: string; text: string }>;

// Tools: every tool is a button; the result tile names the projects that list it. Pointing at a
// project in the result lights up the rest of its stack in the grid.
export function Tools({ tool, setTool, onOpen }: { tool: string; setTool: (t: string) => void; onOpen: (id: string) => void }) {
  const { dict, s } = useD2();
  const reduce = useReducedMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const [peek, setPeek] = useState<Project | null>(null);
  const used = projectsUsing(tool);
  const n = names(dict);
  const groups = Object.keys(stack) as (keyof typeof stack)[];
  const rel = new Set((peek?.stack ?? []).map((x) => x.toLowerCase()));

  return (
    <section id="tools" className="d2-section" aria-labelledby="tools-title">
      <SectionHead id="tools" title={dict.stack.title} intro={dict.stack.hint} />
      <div className="d2-board d2-tools">
        <Tile c={8} t={6} className="d2-tool-grid">
          {groups.map((g) => (
            <div key={g} className={`d2-tool-group is-${g}`} role="group" aria-labelledby={`tg-${g}`}>
              <h3 id={`tg-${g}`} className="d2-tile-label">
                {dict.stack.groups[g]}
              </h3>
              <ul>
                {stack[g].map((t) => {
                  const c = projectsUsing(t).length;
                  return (
                    <li key={t}>
                      <button type="button" aria-pressed={tool === t} className={`${c ? "" : "is-zero"}${rel.has(t.toLowerCase()) ? " is-rel" : ""}`} onClick={() => setTool(t)}>
                        {tool === t ? <motion.span layoutId="d2-tool-on" className="d2-tool-on" transition={{ type: "spring", stiffness: 420, damping: 36 }} /> : null}
                        <span className="d2-tool-name">{t}</span>
                        <span className="d2-count">{c}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Tile>
        <Tile c={4} t={6} className="d2-tool-result" tone="ink" i={1}>
          <div className="d2-tool-result-in" aria-live="polite">
            <p className="d2-tool-big">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={tool}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                >
                  {tool}
                </motion.span>
              </AnimatePresence>
              <span className="d2-tool-big-n">{used.length}</span>
            </p>
            <p className="d2-tool-hint">{used.length ? dict.stack.pick : s.noProject}</p>
            <ul className="d2-tool-projects" onPointerLeave={() => setPeek(null)}>
              <AnimatePresence initial={false} mode="popLayout">
                {used.map((p) => {
                  const has = p.id in shots;
                  const inner = (
                    <>
                      <span className="d2-tool-thumb" aria-hidden="true">
                        {has ? (
                          <Image src={shotSrc(p.id, "desktop", "light")} alt="" fill sizes="80px" />
                        ) : (
                          <Icon name={p.type === "mobile" ? "phone" : p.type === "tool" ? "terminal" : "browser"} size={18} />
                        )}
                      </span>
                      <span className="d2-tool-pname">{n[p.id]?.name}</span>
                      <span className="d2-tool-year">{p.year}</span>
                    </>
                  );
                  return (
                    <motion.li
                      key={p.id}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      onPointerEnter={() => fine && setPeek(p)}
                    >
                      {has ? (
                        <button type="button" onClick={() => onOpen(p.id)} onFocus={() => setPeek(p)} onBlur={() => setPeek(null)}>
                          {inner}
                        </button>
                      ) : (
                        <span className="d2-tool-row" tabIndex={-1}>
                          {inner}
                        </span>
                      )}
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </div>
        </Tile>
      </div>
    </section>
  );
}

// Recommendations: a stack of quotes to flip through, by button, by name or by dragging the top one away.
export function Proof() {
  const { dict, s } = useD2();
  const reduce = useReducedMotion();
  const items = dict.proof.items;
  const [top, setTop] = useState(0);
  const go = (d: number) => setTop((t) => (t + d + items.length) % items.length);

  return (
    <section id="proof" className="d2-section" aria-labelledby="proof-title">
      <SectionHead id="proof" title={dict.proof.title} />
      <div className="d2-board">
        <Tile c={8} t={6} className="d2-recs is-sunk" tone="sunk">
          <div className="d2-rec-stack">
            {items.map((r, k) => {
              const depth = (k - top + items.length) % items.length;
              const front = depth === 0;
              return (
                <motion.figure
                  key={r.name}
                  className="d2-rec"
                  aria-hidden={!front}
                  inert={!front}
                  style={{ zIndex: items.length - depth }}
                  animate={reduce ? { opacity: front ? 1 : 0 } : { y: depth * 18, scale: 1 - depth * 0.045, rotate: depth === 0 ? 0 : depth % 2 ? 1.6 : -1.4, opacity: depth > 2 ? 0 : 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  drag={front && !reduce ? "x" : false}
                  dragSnapToOrigin
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 600) go(1);
                  }}
                >
                  <blockquote>
                    <p className="d2-rec-quote">{r.quote}</p>
                    <p className="d2-rec-text">{r.text}</p>
                  </blockquote>
                  <figcaption>
                    <span className="d2-rec-name">{r.name}</span>
                    <span className="d2-rec-role">
                      {r.role} · {r.relation}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </Tile>
        <Tile c={4} t={6} className="d2-rec-side" i={1}>
          <ul className="d2-rec-people">
            {items.map((r, k) => (
              <li key={r.name}>
                <button type="button" aria-pressed={top === k} onClick={() => setTop(k)}>
                  {top === k ? <motion.span layoutId="d2-rec-on" className="d2-rec-on" transition={{ type: "spring", stiffness: 400, damping: 34 }} /> : null}
                  <span className="d2-rec-pname">{r.name}</span>
                  <span className="d2-rec-prel">{r.relation}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="d2-rec-nav">
            <button type="button" className="d2-icon-btn" onClick={() => go(-1)} aria-label={s.prevRec}>
              <Icon name="left" />
            </button>
            <span className="d2-rec-count">
              {top + 1} / {items.length}
            </span>
            <button type="button" className="d2-icon-btn" onClick={() => go(1)} aria-label={s.nextRec}>
              <Icon name="right" />
            </button>
          </div>
        </Tile>
      </div>
    </section>
  );
}
