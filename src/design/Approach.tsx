"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useRef, useState, useSyncExternalStore } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import "./approach/approach.css";
import { Graphic } from "./approach/graphics";
import { MOTION, type Ctx, type Origin } from "./approach/motion";
import { SectionHead } from "./primitives";

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

// Words of the role text, each in its own clip box so it can rise from behind the baseline.
function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, j) => (
        <span key={j}>
          <span className="ap-w">
            <span className="ap-wi" style={{ "--w": j } as Vars}>
              {w}
            </span>
          </span>
          {j < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

const noop = () => () => {};

export function Approach({ dict, lang }: { dict: Dict; lang: Lang }) {
  const roles = dict.approach.roles;
  const style = MOTION;
  // The reduced-motion preference is only known in the browser; until hydration is done render as
  // the server did, so the markup matches.
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const prefersReduced = useReducedMotion();
  const reduce = hydrated && !!prefersReduced;
  const [st, setSt] = useState<{ i: number; dir: 1 | -1 }>({ i: 0, dir: 1 });
  const i = st.i;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const layer = useRef<HTMLDivElement>(null);
  const seen = useInView(layer, { once: true, margin: "0px 0px -15% 0px" });

  // Where the active tab sits relative to the panel, clamped to its edge, and the radius that
  // covers the whole panel from there (used by the aperture motion).
  const origin = (): Origin => {
    const t = tabs.current[i]?.getBoundingClientRect();
    const l = layer.current?.getBoundingClientRect();
    if (!t || !l) return { x: 0, y: 0, r: 2000 };
    const x = Math.min(Math.max(t.left + t.width / 2 - l.left, 0), l.width);
    const y = Math.min(Math.max(t.top + t.height / 2 - l.top, 0), l.height);
    return {
      x,
      y,
      r: Math.hypot(Math.max(x, l.width - x), Math.max(y, l.height - y)) + 2,
    };
  };
  const ctx: Ctx = { dir: st.dir, origin };

  const pick = (n: number, dir: 1 | -1) => {
    if (n !== i) setSt({ i: n, dir });
  };
  const move = (e: React.KeyboardEvent, k: number) => {
    const d =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    const n =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? roles.length - 1
          : d
            ? (k + d + roles.length) % roles.length
            : -1;
    if (n < 0) return;
    e.preventDefault();
    pick(n, d ? (d as 1 | -1) : n > k ? 1 : -1);
    tabs.current[n]?.focus();
  };

  const key = seen ? String(i) : "pre";
  const r = roles[i];

  return (
    <section
      id="approach"
      className="db-section"
      aria-labelledby="approach-title"
    >
      <SectionHead
        id="approach"
        title={dict.approach.title}
        intro={dict.approach.intro}
      />
      <div className="db-appr">
        <div
          className="db-appr-tabs"
          role="tablist"
          aria-orientation="vertical"
        >
          {roles.map((x, k) => (
            <button
              key={x.name}
              ref={(el) => {
                tabs.current[k] = el;
              }}
              type="button"
              role="tab"
              id={`role-tab-${k}`}
              aria-selected={k === i}
              aria-controls="role-panel"
              tabIndex={k === i ? 0 : -1}
              className="db-appr-tab"
              onClick={() => pick(k, k > i ? 1 : -1)}
              onKeyDown={(e) => move(e, k)}
            >
              {k === i ? (
                <motion.i
                  layoutId="appr-bar"
                  className="db-appr-bar"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 34 }
                  }
                />
              ) : null}
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <div
          className={`ap-panel ap-m3 is-g4`}
          role="tabpanel"
          id="role-panel"
          aria-labelledby={`role-tab-${i}`}
          tabIndex={0}
        >
          {/* Sizer: the tallest role decides the panel height, so switching never moves the page. */}
          <div className="ap-sizer" aria-hidden="true">
            <div className="ap-stage" />
            <div className="ap-sizer-texts">
              {roles.map((x) => (
                <p key={x.name} className="db-appr-text ap-text">
                  {x.text}
                </p>
              ))}
            </div>
          </div>
          <div
            ref={layer}
            className={`ap-layer${style.clip ? " is-clip" : ""}`}
          >
            <AnimatePresence
              key={reduce ? "r" : "m"}
              mode={reduce ? "sync" : style.mode}
              initial={false}
              custom={ctx}
            >
              <motion.div
                key={key}
                className="ap-slide"
                custom={ctx}
                variants={style.slide}
                initial={reduce ? false : "hidden"}
                animate={key === "pre" ? "hidden" : "show"}
                exit={reduce || key === "pre" ? undefined : "exit"}
              >
                {style.edge && !reduce ? (
                  <motion.i
                    className={`ap-edge is-${st.dir > 0 ? "r" : "l"}`}
                    aria-hidden="true"
                    custom={ctx}
                    variants={style.edge}
                  />
                ) : null}
                <div className="ap-stage" aria-hidden="true">
                  <Graphic k={i} lang={lang} />
                </div>
                <p className="db-appr-text ap-text">
                  {!reduce ? <Words text={r.text} /> : r.text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
