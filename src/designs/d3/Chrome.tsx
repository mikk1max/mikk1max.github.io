"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { Dict } from "@/content/en";
import { langNames, langs, site, type Lang } from "@/content/site";
import { extra } from "@/design/copy";
import { ThemeToggle } from "@/components/ThemeToggle";
import { EASE } from "./fx";
import { s3 } from "./strings";

export type Chapter = { id: string; label: string };

// A slim bar: the name, the chapter you are in, the chapter list, language and theme.
// A hairline at the very top fills as the film plays. On phones the bar moves to the bottom edge.
export function Chrome({ lang, dict, chapters, active }: { lang: Lang; dict: Dict; chapters: Chapter[]; active: string }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
  const dlg = useRef<HTMLDialogElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const current = chapters.find((c) => c.id === active);
  const idx = current ? chapters.indexOf(current) : -1;

  const close = () => dlg.current?.close();

  return (
    <>
      <motion.div className="d3-progress" aria-hidden="true" style={{ scaleX: reduce ? scrollYProgress : progress }} />
      <header className="d3-bar">
        <a className="d3-bar-name" href="#top">
          {site.name}
        </a>
        <button
          ref={btn}
          type="button"
          className="d3-bar-chapter"
          aria-haspopup="dialog"
          onClick={() => dlg.current?.showModal()}
        >
          <span className="d3-bar-label">{extra[lang].nav}</span>
          <span className="d3-bar-now" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={current?.id ?? "top"}
                initial={reduce ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={reduce ? undefined : { y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {current?.label ?? ""}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="d3-bar-ticks" aria-hidden="true">
            {chapters.map((c, i) => (
              <i key={c.id} className={i <= idx ? "is-on" : undefined} />
            ))}
          </span>
        </button>
        <nav className="d3-bar-tools" aria-label={dict.ui.language}>
          <ul className="d3-langs">
            {langs.map((l) => (
              <li key={l}>
                <a href={`/${l}/alt/3/`} hrefLang={l} lang={l} aria-label={langNames[l]} aria-current={l === lang ? "true" : undefined}>
                  {s3[l].short}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle label={dict.ui.theme} />
      </header>

      <dialog
        ref={dlg}
        className="d3-menu"
        aria-label={extra[lang].nav}
        onClick={(e) => {
          if (e.target === dlg.current) close();
        }}
        onClose={() => btn.current?.focus()}
      >
        <div className="d3-menu-in">
          <div className="d3-menu-head">
            <p>{site.name}</p>
            <button type="button" className="d3-menu-x" onClick={close}>
              {dict.ui.close}
            </button>
          </div>
          <nav aria-label={extra[lang].nav}>
            <ol className="d3-menu-list">
              {chapters.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} aria-current={c.id === active ? "location" : undefined} onClick={close}>
                    {c.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <p className="d3-menu-mail">
            <a className="d3-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}
