"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { credentials } from "@/content/credentials";
import { demoData, projectById } from "@/content/site";
import { shots, type Theme } from "@/content/shots";
import { Browser, Phone, Tablet } from "./Devices";
import { Icon, Sr, Status, useD2 } from "./ui";

const closeDialog = (e: React.MouseEvent<HTMLElement>) => e.currentTarget.closest("dialog")?.close();

// A native <dialog>: focus stays inside, Escape closes it and the page behind is inert.
function Modal({ label, onClose, className = "", children }: { label: string; onClose: () => void; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`d2-dlg ${className}`}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {children}
    </dialog>
  );
}

export function ProjectDialog({ id, onClose }: { id: string; onClose: () => void }) {
  const { dict } = useD2();
  const reduce = useReducedMotion();
  const p = projectById(id);
  const t = dict.projects.items[id as keyof typeof dict.projects.items];
  const lab = dict.projects.labels;
  const v = dict.ui.viewer;
  const shot = shots[id];
  const total = shot.screens;
  const [screen, setScreen] = useState(1);
  const [theme, setTheme] = useState<Theme>("light");
  const [dir, setDir] = useState(1);
  const go = (to: number) => {
    setDir(to > screen ? 1 : -1);
    setScreen(((to - 1 + total) % total) + 1);
  };
  const counter = v.screens.replace("{n}", String(screen)).replace("{total}", String(total));
  const demo = (demoData as readonly string[]).includes(id);

  return (
    <Modal label={t.name} onClose={onClose}>
      <div
        className="d2-dlg-body"
        onKeyDown={(e) => {
          if ((e.target as HTMLElement).closest("[role=radiogroup]")) return;
          if (e.key === "ArrowRight") go(screen + 1);
          else if (e.key === "ArrowLeft") go(screen - 1);
        }}
      >
        <header className="d2-dlg-head">
          <div>
            <h3 className="d2-dlg-title">{t.name}</h3>
            <p className="d2-dlg-meta">
              {p.year} · {lab.types[p.type]} · {lab.roles[p.role]}
            </p>
          </div>
          <button type="button" className="d2-icon-btn" onClick={closeDialog} aria-label={v.close}>
            <Icon name="close" />
          </button>
        </header>

        <div className="d2-dlg-stage">
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            <motion.div
              key={`${screen}-${theme}`}
              className="d2-dlg-devices"
              custom={dir}
              initial={reduce ? false : { opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: dir * -40 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              {shot.size.desktop ? <Browser id={id} url={p.url} theme={theme} screen={screen} alt={`${t.name}, ${counter}`} sizes="(max-width: 720px) 100vw, 60vw" priority /> : null}
              {shot.size.tablet ? <Tablet id={id} theme={theme} screen={screen} className="is-dlg" sizes="20vw" /> : null}
              {shot.size.phone ? <Phone id={id} theme={theme} screen={screen} className="is-dlg" sizes="14vw" /> : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="d2-dlg-controls">
          <div className="d2-pager">
            <button type="button" className="d2-icon-btn" onClick={() => go(screen - 1)} aria-label={v.prev}>
              <Icon name="left" />
            </button>
            <p className="d2-pager-count" aria-live="polite">
              {counter}
            </p>
            <button type="button" className="d2-icon-btn" onClick={() => go(screen + 1)} aria-label={v.next}>
              <Icon name="right" />
            </button>
          </div>
          {shot.themes.includes("dark") ? (
            <div className="d2-seg is-small" role="radiogroup" aria-label={v.compare}>
              {(["light", "dark"] as const).map((th) => (
                <button key={th} type="button" role="radio" aria-checked={theme === th} onClick={() => setTheme(th)}>
                  {theme === th ? <motion.span layoutId="d2-dlg-theme" className="d2-seg-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} /> : null}
                  <span className="d2-seg-label">{v[th]}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="d2-dlg-foot">
          <div>
            <p className="d2-dlg-text">{t.text}</p>
            <p className="d2-dlg-note">{demo ? dict.ui.demoNote : dict.ui.screenNote}</p>
          </div>
          <div className="d2-dlg-side">
            <Status status={p.status} label={lab.status[p.status]} />
            <p className="d2-dlg-stack">{p.stack.join(", ")}</p>
            {p.url || p.repo ? (
              <a className="d2-btn is-primary is-small" href={p.url ?? p.repo} target="_blank" rel="noopener noreferrer">
                {p.url ? (p.url.includes("github.com") ? dict.ui.openRepo : dict.ui.visit) : dict.ui.code}
                <Icon name="out" size={16} />
                <Sr> ({t.name})</Sr>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </Modal>
  );
}

// The full scan of a certificate, a diploma or a publication, with its links.
export function DocDialog({ id, name, detail, onClose }: { id: string; name: string; detail: string; onClose: () => void }) {
  const { dict } = useD2();
  const c = credentials[id];
  return (
    <Modal label={name} onClose={onClose} className="is-doc">
      <div className="d2-dlg-body">
        <header className="d2-dlg-head">
          <div>
            <h3 className="d2-dlg-title">{name}</h3>
            <p className="d2-dlg-meta">{detail}</p>
          </div>
          <button type="button" className="d2-icon-btn" onClick={closeDialog} aria-label={dict.ui.viewer.close}>
            <Icon name="close" />
          </button>
        </header>
        {c?.image ? (
          <div className={`d2-doc-full${c.wide ? " is-wide" : ""}`}>
            <Image src={c.image} alt={`${name}, ${detail}`} width={c.wide ? 1400 : 990} height={c.wide ? 1000 : 1400} sizes="(max-width: 720px) 92vw, 60vw" />
          </div>
        ) : null}
        <div className="d2-doc-links">
          {c?.pdf ? (
            <a className="d2-btn is-quiet is-small" href={c.pdf} target="_blank" rel="noopener noreferrer">
              {dict.ui.viewer.pdf}
              <Icon name="out" size={16} />
            </a>
          ) : null}
          {c?.online ? (
            <a className="d2-btn is-quiet is-small" href={c.online} target="_blank" rel="noopener noreferrer">
              {dict.ui.viewer.online}
              <Icon name="out" size={16} />
            </a>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
