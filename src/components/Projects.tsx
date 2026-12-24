"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useState } from "react";
import type { Dict } from "@/content/en";
import { featured, projects, type Project } from "@/content/site";
import { Reveal } from "./Reveal";

const previews = Object.fromEntries(featured.map((f) => [f.id, f.image])) as Record<string, string>;

function statusLabel(p: Project, dict: Dict) {
  if (p.status === "building") return dict.ui.soon;
  if (p.status === "private") return dict.ui.privateWork;
  return null;
}

export function Projects({ dict }: { dict: Dict }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title" onPointerMove={onMove}>
      <div className="wrap">
        <Reveal as="h2" className="section-title">
          <span id="projects-title">{dict.projects.title}</span>
        </Reveal>
        <Reveal as="p" className="section-intro" delay={0.1}>
          {dict.projects.intro}
        </Reveal>
        <ul className="rows" onPointerLeave={() => setHover(null)}>
          {projects.map((p, i) => {
            const t = dict.projects.items[p.id as keyof typeof dict.projects.items];
            const status = statusLabel(p, dict);
            const inner = (
              <>
                <span className="row-year">{p.year}</span>
                <span className="row-main">
                  <span className="row-name">{t.name}</span>
                  <span className="row-text">{t.text}</span>
                </span>
                <span className="row-role">{t.role}</span>
                <span className="row-stack">{status ?? p.stack.join(", ")}</span>
                <span className="row-go" aria-hidden="true">
                  {p.url ? "↗" : ""}
                </span>
              </>
            );
            return (
              <Reveal as="li" key={p.id} delay={Math.min(i, 5) * 0.04} y={18}>
                {p.url ? (
                  <a
                    className="row"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerEnter={() => setHover(p.id)}
                    onFocus={() => setHover(p.id)}
                    onBlur={() => setHover(null)}
                  >
                    {inner}
                    <span className="sr-only"> ({dict.ui.visit})</span>
                  </a>
                ) : (
                  <div className="row is-static">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
      {!reduce && (
        <div className="peek-layer" aria-hidden="true">
          <AnimatePresence>
            {hover && previews[hover] && (
              <motion.div
                key={hover}
                className="peek"
                style={{ x: sx, y: sy }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.22 }}
              >
                <Image src={previews[hover]} alt="" width={720} height={450} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
