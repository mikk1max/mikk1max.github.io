"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import { extra } from "./copy";
import { SectionHead } from "./primitives";

const EASE = [0.2, 0.8, 0.2, 1] as const;

// Stage columns of the lane diagrams, and the lanes of a team.
const X = [70, 225, 380, 535];
const LANES = [48, 88, 128, 168];

// One diagram per role, drawn in the two colours of the page. It shows who carries the work from
// brief to launch: one person all the way, a lead who sets the lanes, a loop that never ends
// because users keep giving feedback, or one lane of a team with a review gate in the middle.
function RoleDiagram({ kind, lang }: { kind: number; lang: Lang }) {
  const reduce = useReducedMotion();
  const s = extra[lang].stages;
  const draw = (delay = 0, duration = 0.9) => ({
    initial: reduce ? false : { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration, delay, ease: EASE },
  });
  const pop = (delay = 0) => ({
    initial: reduce ? false : { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.4, delay, ease: EASE },
    style: { transformBox: "fill-box" as const, transformOrigin: "center" },
  });
  const label = (x: number, y: number, text: string, anchor: "middle" | "start" | "end" = "middle") => (
    <text key={`${x}-${y}-${text}`} x={x} y={y} textAnchor={anchor} className="db-dg-label">
      {text}
    </text>
  );
  const stageLabels = [s.brief, s.design, s.build, s.launch];

  return (
    <svg className="db-dg" viewBox="0 0 640 230" aria-hidden="true">
      {kind === 0 ? (
        <g>
          <path d={`M30 108 H${X[3]}`} className="db-dg-line is-hair" />
          <motion.path d={`M30 108 H${X[3]}`} className="db-dg-line is-hot" {...draw(0.1, 1.2)} />
          <motion.circle cx="30" cy="108" r="13" className="db-dg-core" {...pop(0)} />
          {X.map((x, i) => (
            <motion.circle key={x} cx={x} cy="108" r="9" className="db-dg-node" {...pop(0.35 + i * 0.28)} />
          ))}
          {X.map((x, i) => label(x, 210, stageLabels[i]))}
        </g>
      ) : null}

      {kind === 1 ? (
        <g>
          {LANES.map((y, i) => (
            <g key={y}>
              <path d={`M${X[0]} ${y} H${X[3]}`} className="db-dg-line is-hair" />
              <motion.path d={`M30 108 C 50 108, 50 ${y}, ${X[0]} ${y}`} className="db-dg-line is-hot is-thin" {...draw(0.1 + i * 0.1, 0.7)} />
              <motion.path d={`M${X[3]} ${y} C 565 ${y}, 575 108, 600 108`} className="db-dg-line is-hair" {...draw(0.8 + i * 0.05, 0.6)} />
              {X.slice(0, 4).map((x, j) => (
                <motion.circle key={x} cx={x} cy={y} r="5" className="db-dg-dot" {...pop(0.5 + j * 0.12 + i * 0.05)} />
              ))}
            </g>
          ))}
          <motion.circle cx="30" cy="108" r="13" className="db-dg-core" {...pop(0)} />
          <motion.circle cx="610" cy="108" r="11" className="db-dg-node" {...pop(1.2)} />
          {X.map((x, i) => label(x, 215, stageLabels[i]))}
        </g>
      ) : null}

      {kind === 2 ? (
        <g>
          <ellipse cx="320" cy="108" rx="170" ry="70" className="db-dg-line is-hair" />
          <motion.path d="M320 38 A170 70 0 0 1 490 108 A170 70 0 0 1 320 178 A170 70 0 0 1 150 108 A170 70 0 0 1 320 38" className="db-dg-line is-hot" {...draw(0.1, 1.4)} />
          <circle r="7" className="db-dg-core db-dg-runner" />
          {(
            [
              [150, 108, s.design, "end"],
              [320, 38, s.build, "middle"],
              [490, 108, s.launch, "start"],
              [320, 178, s.feedback, "middle"],
            ] as const
          ).map(([x, y, t, a], i) => (
            <g key={t}>
              <motion.circle cx={x} cy={y} r="9" className="db-dg-node" {...pop(0.3 + i * 0.25)} />
              {label(x + (a === "end" ? -18 : a === "start" ? 18 : 0), y + (a === "middle" ? (y < 100 ? -18 : 26) : 5), t, a)}
            </g>
          ))}
        </g>
      ) : null}

      {kind === 3 ? (
        <g>
          {LANES.map((y, i) => (
            <g key={y}>
              <path d={`M${X[0]} ${y} H${X[3]}`} className={`db-dg-line ${i === 2 ? "is-hair" : "is-hair is-faint"}`} />
              {X.map((x) => (
                <circle key={x} cx={x} cy={y} r="5" className={i === 2 ? "db-dg-dot" : "db-dg-dot is-faint"} />
              ))}
            </g>
          ))}
          <motion.path d={`M${X[0]} ${LANES[2]} H${X[3]}`} className="db-dg-line is-hot" {...draw(0.1, 1.2)} />
          <line x1={X[2]} y1="22" x2={X[2]} y2="192" className="db-dg-gate" />
          <motion.rect x={X[2] - 9} y={LANES[2] - 9} width="18" height="18" className="db-dg-core" {...pop(0.9)} />
          {label(X[2], 14, s.review)}
          {X.map((x, i) => label(x, 215, stageLabels[i]))}
        </g>
      ) : null}
    </svg>
  );
}

export function Approach({ dict, lang }: { dict: Dict; lang: Lang }) {
  const roles = dict.approach.roles;
  const [i, setI] = useState(0);
  const r = roles[i];
  const reduce = useReducedMotion();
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
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <RoleDiagram kind={i} lang={lang} />
              <p className="db-appr-text">{r.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
