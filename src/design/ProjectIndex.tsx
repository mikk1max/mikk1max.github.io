"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { projects, type Project } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import { ProjectDialog } from "@/components/ProjectDialog";
import { useMedia } from "./hooks";
import { Rule, SectionHead } from "./primitives";

type Item = Dict["projects"]["items"][keyof Dict["projects"]["items"]];

export function ProjectIndex({ dict }: { dict: Dict }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = reduce ? { stiffness: 1000, damping: 100 } : { stiffness: 170, damping: 19, mass: 0.7 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);
  const tilt = useTransform(useVelocity(sx), [-1600, 1600], [-5, 5], { clamp: true });

  const track = (e: React.PointerEvent) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };
  const focusAt = (el: HTMLElement, id: string) => {
    if (fine && id in shots) {
      const r = el.getBoundingClientRect();
      mx.jump(r.right - r.width * 0.28);
      my.jump(r.top + r.height / 2);
      setHover(id);
    }
  };

  const label = (p: Project) => {
    if (p.status === "building") return dict.ui.soon;
    if (p.status === "private") return dict.ui.privateWork;
    return null;
  };

  return (
    <section id="projects" className="db-section" aria-labelledby="projects-title">
      <SectionHead id="projects" title={dict.projects.title} intro={dict.projects.intro} />
      <ul className="db-list" onPointerMove={fine ? track : undefined} onPointerLeave={() => setHover(null)}>
        {projects.map((p) => {
          const t = dict.projects.items[p.id as keyof typeof dict.projects.items] as Item;
          const hasShots = p.id in shots;
          const action = hasShots ? dict.ui.viewer.open : p.url ? dict.ui.visit : null;
          const body = (
            <>
              <span className="db-row-year">{p.year}</span>
              <span className="db-row-name">{t.name}</span>
              <span className="db-row-meta">
                <span className="db-row-role">{t.role}</span>
                <span className="db-row-stack">{p.stack.join(", ")}</span>
                <span className="db-row-state">
                  {label(p) ? <span className="db-tag">{label(p)}</span> : null}
                  {action ? <span className="db-row-act">{action}</span> : null}
                </span>
              </span>
            </>
          );
          const hoverProps = {
            onFocus: (e: React.FocusEvent<HTMLElement>) => e.currentTarget.matches(":focus-visible") && focusAt(e.currentTarget, p.id),
            onBlur: () => setHover(null),
          };
          return (
            <li key={p.id} className="db-item" onPointerEnter={() => fine && setHover(hasShots ? p.id : null)}>
              <Rule />
              {hasShots ? (
                <button
                  type="button"
                  className="db-row"
                  {...hoverProps}
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setOpen(p.id);
                  }}
                >
                  {body}
                </button>
              ) : p.url ? (
                <a className="db-row" href={p.url} target="_blank" rel="noopener noreferrer" {...hoverProps}>
                  {body}
                </a>
              ) : (
                <div className="db-row is-static">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <Rule />

      {fine ? (
        <motion.div className="db-preview" aria-hidden="true" style={{ x: sx, y: sy }}>
          <motion.div style={{ rotate: reduce ? 0 : tilt }}>
            <AnimatePresence mode="popLayout">
              {hover && hover in shots ? (
                <motion.div
                  key={hover}
                  className="db-preview-card"
                  initial={reduce ? false : { opacity: 0, scale: 0.86, clipPath: "inset(12% 12% 12% 12%)" }}
                  animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
                  transition={{ duration: 0.38, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <Image src={shotSrc(hover, "desktop", "light")} alt="" width={1440} height={900} sizes="26rem" />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      ) : null}

      {open ? (
        <ProjectDialog
          id={open}
          dict={dict}
          onClose={() => {
            setOpen(null);
            setHover(null);
            opener.current?.focus();
          }}
        />
      ) : null}
    </section>
  );
}
