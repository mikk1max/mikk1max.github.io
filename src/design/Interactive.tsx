"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { projectsUsing, stack } from "@/content/site";
import { Rule, SectionHead } from "./primitives";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/* ------------------------------------------------------------------ experience: a timeline that fills as you scroll */

function Stop({
  x,
  now,
}: {
  x: Dict["experience"]["items"][number];
  now: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 62%", "end 62%"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });
  const on = useInView(ref, { margin: "-45% 0px -45% 0px" });
  return (
    <li ref={ref} className={`db-tl-item${on ? " is-on" : ""}`}>
      <p className="db-exp-when">
        <span>{x.when}</span>
        <span>{x.where}</span>
      </p>
      <span className="db-tl-rail" aria-hidden="true">
        <motion.i
          className="db-tl-fill"
          style={{ scaleY: reduce ? 1 : fill }}
        />
        <b className={`db-tl-dot${now ? " is-now" : ""}`} />
      </span>
      <div className="db-tl-body">
        <h3 className="db-h3">
          {x.role}
          <span className="db-exp-org">
            {x.org.startsWith("Iterators") ? (
              <a
                className="db-inline-link"
                href="https://www.iteratorshq.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                {x.org}
              </a>
            ) : (
              x.org
            )}
          </span>
        </h3>
        <p className="db-exp-text">{x.text}</p>
      </div>
    </li>
  );
}

export function Experience({ dict }: { dict: Dict }) {
  return (
    <section
      id="experience"
      className="db-section"
      aria-labelledby="experience-title"
    >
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
      <SectionHead
        id="tools"
        title={dict.stack.title}
        intro={dict.stack.hint}
      />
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
                      <button
                        type="button"
                        className="db-tool"
                        aria-pressed={sel === t}
                        onClick={() => setSel(sel === t ? null : t)}
                      >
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
            <motion.p
              key={sel}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <strong>{sel}</strong>
              <span>{dict.stack.usedIn}</span>
              {used.map((p) => names[p.id].name).join(", ")}
            </motion.p>
          ) : (
            <motion.p
              key="none"
              className="db-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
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
  // Only three people are listed at a time; the rest wait until the rotation or the visitor reaches them.
  const SHOWN = 3;
  const [w, setW] = useState(0);
  const refocus = useRef<number | null>(null);
  const select = (n: number) => {
    setI(n);
    setW((prev) => (n < prev ? n : n >= prev + SHOWN ? n - SHOWN + 1 : prev));
  };
  const next = () => select((i + 1) % items.length);
  useEffect(() => {
    if (refocus.current !== null) {
      document.getElementById(`say-tab-${refocus.current}`)?.focus();
      refocus.current = null;
    }
  }, [i, w]);
  const many = items.length > SHOWN;
  const page = (d: number) => {
    const nw = Math.min(Math.max(w + d * SHOWN, 0), items.length - SHOWN);
    setW(nw);
    setI(nw);
  };

  // With reduced motion nothing advances on its own.
  const paused = held || !!reduce;

  return (
    <section id="proof" className="db-section" aria-labelledby="proof-title">
      <SectionHead id="proof" title={dict.proof.title} />
      <div
        className="db-say"
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div className="db-say-side">
          <div
            className="db-say-people"
            role="tablist"
            aria-orientation="vertical"
            aria-label={dict.proof.title}
          >
            {items.slice(w, w + SHOWN).map((x, j) => {
              const k = w + j;
              return (
                <button
                  key={x.name}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  aria-controls="say-panel"
                  id={`say-tab-${k}`}
                  tabIndex={k === i ? 0 : -1}
                  className="db-say-person"
                  onClick={() => select(k)}
                  onKeyDown={(e) => {
                    const d =
                      e.key === "ArrowDown" || e.key === "ArrowRight"
                        ? 1
                        : e.key === "ArrowUp" || e.key === "ArrowLeft"
                          ? -1
                          : 0;
                    if (!d) return;
                    e.preventDefault();
                    const n = (k + d + items.length) % items.length;
                    refocus.current = n;
                    setI(n);
                  }}
                >
                  <span className="db-say-initials" aria-hidden="true">
                    {x.name
                      .split(" ")
                      .map((word) => word[0].toUpperCase())
                      .join("")}
                  </span>
                  <span className="db-say-meta">
                    <strong>{x.name}</strong>
                    <span>{x.role}</span>
                    <em>{x.relation}</em>
                  </span>
                  {k === i ? (
                    <span className="db-say-bar" aria-hidden="true">
                      <i
                        key={i}
                        className={paused ? "is-held" : ""}
                        style={{ animationDuration: `${TURN}s` }}
                        onAnimationEnd={next}
                      />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          {many ? (
            <div className="db-say-pager">
              <button
                type="button"
                className="db-say-page"
                onClick={() => page(-1)}
                disabled={w === 0}
                aria-label={dict.ui.viewer.prev}
              >
                ‹
              </button>
              <span aria-live="polite">
                {w + 1}–{Math.min(w + SHOWN, items.length)} / {items.length}
              </span>
              <button
                type="button"
                className="db-say-page"
                onClick={() => page(1)}
                disabled={w + SHOWN >= items.length}
                aria-label={dict.ui.viewer.next}
              >
                ›
              </button>
            </div>
          ) : null}
        </div>
        <div
          className="db-say-stage"
          role="tabpanel"
          id="say-panel"
          aria-labelledby={`say-tab-${i}`}
        >
          <svg
            className="db-say-mark"
            viewBox="0 0 64 48"
            width="72"
            height="54"
            aria-hidden="true"
          >
            <path d="M0 48V28C0 12 9 2 26 0v10C17 12 14 18 14 26h12v22zM36 48V28C36 12 45 2 62 0v10C53 12 50 18 50 26h12v22z" />
          </svg>
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={i}
              className="db-say-quote"
              exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
            >
              {p.quote.split(" ").map((w, k) => (
                <motion.span
                  key={k}
                  initial={reduce ? false : { opacity: 0, y: "0.4em" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: EASE,
                    delay: Math.min(k * 0.014, 0.7),
                  }}
                >
                  {w}{" "}
                </motion.span>
              ))}
            </motion.blockquote>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={i}
              className="db-say-text"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.35 }}
            >
              {p.text}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
