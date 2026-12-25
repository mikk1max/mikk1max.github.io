"use client";

import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { projectsUsing, stack } from "@/content/site";
import { Rise, Rule, SectionHead } from "./primitives";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/* ------------------------------------------------------------------ approach: four roles */

// A small diagram per role, drawn with the same two colours as the page: who is in the picture.
function RoleGlyph({ kind }: { kind: number }) {
  const sat = [0, 1, 2, 3, 4, 5];
  return (
    <svg className="db-glyph" viewBox="0 0 220 130" role="img" aria-hidden="true">
      {kind === 0 ? (
        <g transform="translate(110 65)">
          <circle className="db-g-ring" r="16" />
          <circle className="db-g-ring is-2" r="16" />
          <circle className="db-g-core" r="16" />
        </g>
      ) : null}
      {kind === 1 ? (
        <g transform="translate(110 65)">
          <g className="db-g-orbit">
            {sat.map((i) => {
              const a = (i / sat.length) * Math.PI * 2;
              const x = Math.cos(a) * 50;
              const y = Math.sin(a) * 50;
              return (
                <g key={i}>
                  <line x1="0" y1="0" x2={x} y2={y} className="db-g-line" />
                  <circle cx={x} cy={y} r="7" className="db-g-dot" />
                </g>
              );
            })}
          </g>
          <circle className="db-g-core" r="16" />
        </g>
      ) : null}
      {kind === 2 ? (
        <g transform="translate(110 65)">
          <circle r="44" className="db-g-path" />
          <g className="db-g-orbit is-slow">
            {[0, 1, 2].map((i) => {
              const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
              return <circle key={i} cx={Math.cos(a) * 44} cy={Math.sin(a) * 44} r={i === 0 ? 11 : 7} className={i === 0 ? "db-g-core" : "db-g-dot"} />;
            })}
          </g>
        </g>
      ) : null}
      {kind === 3 ? (
        <g transform="translate(20 65)">
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={i * 45} cy="0" r={i === 2 ? 15 : 9} className={i === 2 ? "db-g-core" : "db-g-dot db-g-wave"} style={{ animationDelay: `${i * 0.18}s` }} />
          ))}
        </g>
      ) : null}
    </svg>
  );
}

export function Approach({ dict }: { dict: Dict }) {
  const roles = dict.approach.roles;
  const [i, setI] = useState(0);
  const r = roles[i];
  const move = (e: React.KeyboardEvent, k: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (k + d + roles.length) % roles.length;
    setI(n);
    (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
  };
  return (
    <section id="approach" className="db-section" aria-labelledby="approach-title">
      <SectionHead id="approach" title={dict.approach.title} intro={dict.approach.intro} />
      <div className="db-appr">
        <div className="db-appr-tabs" role="tablist" aria-orientation="vertical">
          {roles.map((x, k) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              id={`role-tab-${k}`}
              aria-selected={k === i}
              aria-controls="role-panel"
              tabIndex={k === i ? 0 : -1}
              className="db-appr-tab"
              onClick={() => setI(k)}
              onKeyDown={(e) => move(e, k)}
            >
              {k === i ? <motion.i layoutId="appr-bar" className="db-appr-bar" transition={{ type: "spring", stiffness: 380, damping: 34 }} /> : null}
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <div className="db-appr-panel" role="tabpanel" id="role-panel" aria-labelledby={`role-tab-${i}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <RoleGlyph kind={i} />
              <p className="db-appr-text">{r.text}</p>
              <ul className="db-chips" aria-label={dict.approach.proofLabel}>
                {r.proof.split(", ").map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ services */

const ICONS = [
  // phone
  <path key="a" d="M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2" />,
  // browser
  <path key="b" d="M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01" />,
  // dashboard
  <path key="c" d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  // hand-over
  <path key="d" d="M4 12h12M12 6l6 6-6 6M20 4v16" />,
];

export function Services({ dict }: { dict: Dict }) {
  const spot = (e: React.PointerEvent<HTMLLIElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <section id="services" className="db-section" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} />
      <ul className="db-matrix">
        {dict.services.items.map((s, k) => (
          <li key={s.name} className="db-cell" onPointerMove={spot}>
            <Rule />
            <svg className="db-cell-icon" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
              {ICONS[k]}
            </svg>
            <h3 className="db-h3">{s.name}</h3>
            <p>{s.text}</p>
            <ul className="db-chips">
              {s.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ experience: a timeline that fills as you scroll */

function Stop({ x, now }: { x: Dict["experience"]["items"][number]; now: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 62%", "end 62%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  const on = useInView(ref, { margin: "-45% 0px -45% 0px" });
  return (
    <li ref={ref} className={`db-tl-item${on ? " is-on" : ""}`}>
      <p className="db-exp-when">
        <span>{x.when}</span>
        <span>{x.where}</span>
      </p>
      <span className="db-tl-rail" aria-hidden="true">
        <motion.i className="db-tl-fill" style={{ scaleY: reduce ? 1 : fill }} />
        <b className={`db-tl-dot${now ? " is-now" : ""}`} />
      </span>
      <div className="db-tl-body">
        <h3 className="db-h3">
          {x.role}
          <span className="db-exp-org">{x.org}</span>
        </h3>
        <p className="db-exp-text">{x.text}</p>
      </div>
    </li>
  );
}

export function Experience({ dict }: { dict: Dict }) {
  return (
    <section id="experience" className="db-section" aria-labelledby="experience-title">
      <SectionHead id="experience" title={dict.experience.title} />
      <ol className="db-tl">
        {dict.experience.items.map((x, k) => (
          <Stop key={x.role + x.when} x={x} now={k === 0} />
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ tools: every tool leads to the projects that use it */

export function Tools({ dict }: { dict: Dict }) {
  const [sel, setSel] = useState<string | null>(null);
  const used = sel ? projectsUsing(sel) : [];
  const names = dict.projects.items as Record<string, { name: string }>;
  return (
    <section id="tools" className="db-section" aria-labelledby="tools-title">
      <SectionHead id="tools" title={dict.stack.title} intro={dict.stack.hint} />
      <ul className="db-rows">
        {(Object.keys(stack) as (keyof typeof stack)[]).map((g) => (
          <li key={g} className="db-row-grid db-tools">
            <Rule />
            <h3 className="db-tools-group">{dict.stack.groups[g]}</h3>
            <ul className="db-tools-list">
              {stack[g].map((t) => {
                const n = projectsUsing(t).length;
                return (
                  <li key={t}>
                    {n ? (
                      <button type="button" className="db-tool" aria-pressed={sel === t} onClick={() => setSel(sel === t ? null : t)}>
                        {t}
                        <sup>{n}</sup>
                      </button>
                    ) : (
                      <span className="db-tool is-plain">{t}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      <Rule />
      <div className="db-tool-out" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {sel ? (
            <motion.p key={sel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE }}>
              <strong>{sel}</strong>
              <span>{dict.stack.usedIn}</span>
              {used.map((p) => names[p.id].name).join(", ")}
            </motion.p>
          ) : (
            <motion.p key="none" className="db-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {dict.stack.pick}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ what people say: one voice at a time */

const TURN = 11; // seconds per recommendation

export function Proof({ dict }: { dict: Dict }) {
  const items = dict.proof.items;
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const p = items[i];
  const next = () => setI((x) => (x + 1) % items.length);

  // With reduced motion nothing advances on its own.
  const paused = held || !!reduce;

  return (
    <section id="proof" className="db-section" aria-labelledby="proof-title">
      <SectionHead id="proof" title={dict.proof.title} />
      <div className="db-say" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        <div className="db-say-people" role="tablist" aria-orientation="vertical" aria-label={dict.proof.title}>
          {items.map((x, k) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-controls="say-panel"
              id={`say-tab-${k}`}
              tabIndex={k === i ? 0 : -1}
              className="db-say-person"
              onClick={() => setI(k)}
              onKeyDown={(e) => {
                const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const n = (k + d + items.length) % items.length;
                setI(n);
                (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
              }}
            >
              <span className="db-say-initials" aria-hidden="true">
                {x.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span className="db-say-meta">
                <strong>{x.name}</strong>
                <span>{x.role}</span>
                <em>{x.relation}</em>
              </span>
              {k === i ? (
                <span className="db-say-bar" aria-hidden="true">
                  <i key={i} className={paused ? "is-held" : ""} style={{ animationDuration: `${TURN}s` }} onAnimationEnd={next} />
                </span>
              ) : null}
            </button>
          ))}
        </div>
        <div className="db-say-stage" role="tabpanel" id="say-panel" aria-labelledby={`say-tab-${i}`}>
          <svg className="db-say-mark" viewBox="0 0 64 48" width="72" height="54" aria-hidden="true">
            <path d="M0 48V28C0 12 9 2 26 0v10C17 12 14 18 14 26h12v22zM36 48V28C36 12 45 2 62 0v10C53 12 50 18 50 26h12v22z" />
          </svg>
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote key={i} className="db-say-quote" exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}>
              {p.quote.split(" ").map((w, k) => (
                <motion.span key={k} initial={reduce ? false : { opacity: 0, y: "0.4em" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: Math.min(k * 0.014, 0.7) }}>
                  {w}{" "}
                </motion.span>
              ))}
            </motion.blockquote>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={i} className="db-say-text" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ duration: 0.5, ease: EASE, delay: 0.35 }}>
              {p.text}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <Rise>
        <p className="db-note">{dict.proof.note}</p>
      </Rise>
    </section>
  );
}
