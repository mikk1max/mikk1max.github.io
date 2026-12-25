"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { projectById, projectKinds, projects, type ProjectKind } from "@/content/site";
import { shots, shotSrc, type Theme } from "@/content/shots";
import { Arrow, EASE, Words, useMedia } from "./fx";

type Item = { name: string; text: string };
const FOLD = 10;

// The screens of one project, one at a time, in a native dialog. Arrows, buttons or dots page them.
function Viewer({ id, dict, onClose }: { id: string; dict: Dict; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const p = projectById(id);
  const t = (dict.projects.items as Record<string, Item>)[id];
  const lab = dict.projects.labels;
  const v = dict.ui.viewer;
  const sh = shots[id];
  const total = sh.screens;
  const [n, setN] = useState(1);
  const [theme, setTheme] = useState<Theme>("light");
  const reduce = useReducedMotion();
  const count = (k: number) => v.screens.replace("{n}", String(k)).replace("{total}", String(total));

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
    const html = document.documentElement;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
    };
  }, []);

  const go = (to: number) => setN(((to - 1 + total) % total) + 1);

  return (
    <dialog
      ref={ref}
      className="d3-view"
      aria-labelledby="d3-view-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(n + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(n - 1);
        }
      }}
    >
      <div className="d3-view-in">
        <header className="d3-view-head">
          <div>
            <p className="d3-view-meta">
              {p.year}, {lab.types[p.type]}, {lab.roles[p.role]}
            </p>
            <h3 id="d3-view-title" className="d3-view-title">
              {t.name}
            </h3>
          </div>
          <button type="button" className="d3-view-x" onClick={() => ref.current?.close()}>
            {v.close}
          </button>
        </header>

        <div className="d3-view-stage">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={`${n}-${theme}`}
              className="d3-view-shots"
              initial={reduce ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {sh.size.desktop ? (
                <Image className="d3-view-d" src={shotSrc(id, "desktop", theme, n)} alt={`${t.name}, ${count(n)}`} width={1440} height={900} sizes="(min-width: 820px) 70vw, 100vw" />
              ) : null}
              {sh.size.phone ? <Image className="d3-view-p" src={shotSrc(id, "phone", theme, n)} alt="" width={720} height={1565} sizes="(min-width: 820px) 14vw, 40vw" /> : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="d3-view-pager">
          <button type="button" className="d3-round" onClick={() => go(n - 1)} aria-label={v.prev}>
            <Arrow dir="w" />
          </button>
          <p className="d3-view-count" aria-live="polite">
            {count(n)}
          </p>
          <button type="button" className="d3-round" onClick={() => go(n + 1)} aria-label={v.next}>
            <Arrow dir="e" />
          </button>
          {sh.themes.includes("dark") ? (
            <div className="d3-view-theme" role="group" aria-label={v.compare}>
              {(["light", "dark"] as const).map((th) => (
                <button key={th} type="button" aria-pressed={theme === th} onClick={() => setTheme(th)}>
                  {v[th]}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="d3-view-foot">
          <p className="d3-view-text">{t.text}</p>
          <p className="d3-view-stack">{p.stack.join(", ")}</p>
          {p.url || p.repo ? (
            <a className="d3-btn" href={p.url ?? p.repo} target="_blank" rel="noopener noreferrer">
              {p.url ? dict.ui.visit : dict.ui.code}
              <Arrow dir="ne" />
              <span className="d3-sr"> ({t.name})</span>
            </a>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}

// Every project as a large typographic list. With a mouse, a still of the project follows the pointer.
export function Archive({ dict }: { dict: Dict }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const [all, setAll] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, reduce ? { stiffness: 2000, damping: 100 } : { stiffness: 260, damping: 30 });
  const sy = useSpring(my, reduce ? { stiffness: 2000, damping: 100 } : { stiffness: 260, damping: 30 });

  const lab = dict.projects.labels;
  const items = dict.projects.items as Record<string, Item>;
  const matching = projects.filter((p) => kind === "all" || p.kind === kind);
  const shown = all ? matching : matching.slice(0, FOLD);
  const count = (k: ProjectKind | "all") => projects.filter((p) => k === "all" || p.kind === k).length;

  return (
    <section id="d3-projects" className="d3-arch" aria-labelledby="d3-arch-title">
      <header className="d3-head">
        <Words id="d3-arch-title" className="d3-h2" text={dict.projects.title} />
        <p className="d3-intro">{dict.projects.intro}</p>
      </header>
      <div className="d3-filter" role="group" aria-label={dict.projects.title}>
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

      <ul
        className="d3-rows"
        onPointerMove={
          fine
            ? (e) => {
                mx.set(e.clientX);
                my.set(e.clientY);
              }
            : undefined
        }
        onPointerLeave={() => setHover(null)}
      >
        {shown.map((p) => {
          const t = items[p.id];
          const has = p.id in shots;
          const link = p.url ?? p.repo;
          const act = has ? dict.ui.viewer.open : p.url ? dict.ui.visit : p.repo ? dict.ui.code : null;
          const body = (
            <>
              <span className="d3-row-year">{p.year}</span>
              <span className="d3-row-name">{t.name}</span>
              <span className="d3-row-meta">
                {lab.types[p.type]}, {lab.roles[p.role]}
                <span className="d3-row-stack">{p.stack.join(", ")}</span>
              </span>
              <span className="d3-row-end">
                <span className="d3-status" data-status={p.status}>
                  {lab.status[p.status]}
                </span>
                {act ? <span className="d3-row-act">{act}</span> : null}
              </span>
            </>
          );
          return (
            <li key={p.id} onPointerEnter={() => fine && setHover(has ? p.id : null)}>
              {has ? (
                <button
                  type="button"
                  className="d3-row"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setHover(null);
                    setOpen(p.id);
                  }}
                >
                  {body}
                </button>
              ) : link ? (
                <a className="d3-row" href={link} target="_blank" rel="noopener noreferrer">
                  {body}
                </a>
              ) : (
                <div className="d3-row is-static">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      {matching.length > FOLD ? (
        <button type="button" className="d3-more" aria-expanded={all} onClick={() => setAll((x) => !x)}>
          {all ? lab.showLess : lab.showAll.replace("{n}", String(matching.length))}
        </button>
      ) : null}

      {fine ? (
        <motion.div className="d3-peek" aria-hidden="true" style={{ x: sx, y: sy }}>
          <AnimatePresence mode="popLayout">
            {hover ? (
              <motion.div
                key={hover}
                className="d3-peek-card"
                initial={reduce ? false : { opacity: 0, clipPath: "inset(50% 0% 50% 0%)" }}
                animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <Image src={shotSrc(hover, "desktop", "light")} alt="" width={1440} height={900} sizes="24rem" />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}

      {open ? (
        <Viewer
          id={open}
          dict={dict}
          onClose={() => {
            setOpen(null);
            opener.current?.focus();
          }}
        />
      ) : null}
    </section>
  );
}
