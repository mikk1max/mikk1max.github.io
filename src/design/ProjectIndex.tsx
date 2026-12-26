"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { projectKinds, projects, typesOf, type ProjectKind } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import { ProjectDialog } from "./ProjectDialog";
import { FILTER_EVENT } from "./Facts";
import { useMedia, useReduce } from "./hooks";
import { SectionHead } from "./primitives";

type Item = Dict["projects"]["items"][keyof Dict["projects"]["items"]];

// The archive shows this many rows until the visitor asks for the rest.
const FOLD = 8;

export function ProjectIndex({ dict }: { dict: Dict }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReduce();
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState<{ id: string; from: DOMRect } | null>(null);
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const [all, setAll] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  // The tally band above can switch the filter.
  useEffect(() => {
    const on = (e: Event) => {
      const k = (e as CustomEvent<ProjectKind>).detail;
      if (projectKinds.includes(k)) {
        setKind(k);
        setAll(false);
      }
    };
    window.addEventListener(FILTER_EVENT, on);
    return () => window.removeEventListener(FILTER_EVENT, on);
  }, []);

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

  const lab = dict.projects.labels;
  const matching = projects.filter((p) => kind === "all" || p.kind === kind);
  const shown = all ? matching : matching.slice(0, FOLD);
  const count = (k: ProjectKind | "all") => projects.filter((p) => k === "all" || p.kind === k).length;

  return (
    <section id="projects" className="db-section" aria-labelledby="projects-title">
      <SectionHead id="projects" title={dict.projects.title} intro={dict.projects.intro} size="xl" />
      <div className="db-filter" role="group" aria-label={dict.projects.title}>
        {(["all", ...projectKinds] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => {
              setKind(k);
              setAll(false);
              setHover(null);
            }}
          >
            {k === "all" ? lab.all : lab.kinds[k]}
            <span>{count(k)}</span>
          </button>
        ))}
      </div>
      <ul className="db-list" onPointerMove={fine ? track : undefined} onPointerLeave={() => setHover(null)}>
        {shown.map((p) => {
          const t = dict.projects.items[p.id as keyof typeof dict.projects.items] as Item;
          const hasShots = p.id in shots;
          const link = p.url ?? p.repo;
          const action = hasShots ? dict.ui.viewer.open : p.url ? dict.ui.visit : p.repo ? dict.ui.code : null;
          const body = (
            <>
              <span className="db-row-year">{p.year}</span>
              <span className="db-row-name">{t.name}</span>
              <span className="db-row-meta">
                <span className="db-row-role">{typesOf(p).map((t) => lab.types[t]).join(" + ")}</span>
                <span>{lab.roles[p.role]}</span>
              </span>
              <span className="db-row-stack">{p.stack.join(", ")}</span>
              <span className="db-row-state">
                <span className="db-status" data-status={p.status}>
                  {lab.status[p.status]}
                </span>
                {action ? <span className="db-row-act">{action}</span> : null}
              </span>
            </>
          );
          const hoverProps = {
            onFocus: (e: React.FocusEvent<HTMLElement>) => e.currentTarget.matches(":focus-visible") && focusAt(e.currentTarget, p.id),
            onBlur: () => setHover(null),
          };
          return (
            <li key={p.id} className="db-item" onPointerEnter={() => fine && setHover(hasShots ? p.id : null)}>
              {hasShots ? (
                <button
                  type="button"
                  className="db-row"
                  {...hoverProps}
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setOpen({ id: p.id, from: e.currentTarget.getBoundingClientRect() });
                  }}
                >
                  {body}
                </button>
              ) : link ? (
                <a className="db-row" href={link} target="_blank" rel="noopener noreferrer" {...hoverProps}>
                  {body}
                </a>
              ) : (
                <div className="db-row is-static">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      {matching.length > FOLD ? (
        <button type="button" className="db-more" aria-expanded={all} onClick={() => setAll((v) => !v)}>
          {all ? lab.showLess : lab.showAll.replace("{n}", String(matching.length))}
        </button>
      ) : null}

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
          id={open.id}
          from={open.from}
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
