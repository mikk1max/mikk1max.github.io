"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { demoData, projectById } from "@/content/site";
import { shots } from "@/content/shots";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import type { D4Strings } from "./strings";

type WorkItem = { name: string; kicker: string; body: string };

// Everything about one project: the device showcase with its screens, the facts and the links.
// The board lays it on a table and flies the camera to it; the list opens it in a dialog.
export function ProjectSheet({ id, dict, onClose, closeLabel, wide }: { id: string; dict: Dict; s: D4Strings; onClose: () => void; closeLabel: string; wide?: boolean }) {
  const p = projectById(id);
  const item = dict.projects.items[id as keyof Dict["projects"]["items"]];
  const work = (dict.work.items as Record<string, WorkItem | undefined>)[id];
  const lab = dict.projects.labels;
  const v = dict.ui.viewer;
  const total = shots[id]?.screens ?? 0;
  const [screen, setScreen] = useState(1);
  const go = (to: number) => setScreen(((to - 1 + total) % total) + 1);
  const counter = v.screens.replace("{n}", String(screen)).replace("{total}", String(total));
  const name = work?.name ?? item.name;
  const link = p.url ?? p.repo;
  const isRepo = !p.url && !!p.repo;
  const isReleases = !!p.url && p.url.includes("github.com");

  return (
    <div
      className={`d4-sheet${wide ? " is-wide" : ""}`}
      onKeyDown={(e) => {
        if (total < 2 || (e.target as HTMLElement).closest('[role="slider"]')) return;
        if (e.key === "ArrowRight" || e.key === "PageDown") {
          e.preventDefault();
          e.stopPropagation();
          go(screen + 1);
        } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
          e.preventDefault();
          e.stopPropagation();
          go(screen - 1);
        }
      }}
    >
      <header className="d4-sheet-head">
        <div>
          <p className="d4-meta">
            {p.year} · {lab.types[p.type]} · {lab.roles[p.role]}
          </p>
          <h2 id="d4-table-title" className="d4-sheet-title" tabIndex={-1}>
            {name}
          </h2>
        </div>
        <button type="button" className="d4-btn is-quiet" onClick={onClose}>
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {closeLabel}
        </button>
      </header>

      <div className="d4-sheet-grid">
        {total ? (
          <div className="d4-sheet-view">
            <DeviceShowcase id={id} screen={screen} alt={`${name}, ${counter}`} labels={v} priority />
            <div className="d4-pager">
              <p className="d4-note">{(demoData as readonly string[]).includes(id) ? dict.ui.demoNote : dict.ui.screenNote}</p>
              {total > 1 ? (
                <div className="d4-pager-ctl">
                  <button type="button" className="d4-tool" onClick={() => go(screen - 1)} aria-label={v.prev}>
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                      <path d="M12 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <p className="d4-count" aria-live="polite">
                    {counter}
                  </p>
                  <button type="button" className="d4-tool" onClick={() => go(screen + 1)} aria-label={v.next}>
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                      <path d="M8 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="d4-sheet-text">
          {work ? <p className="d4-kicker">{work.kicker}</p> : null}
          <p className="d4-sheet-body">{work?.body ?? item.text}</p>
          <dl className="d4-facts">
            <div>
              <dt>{lab.fields.type}</dt>
              <dd>{lab.types[p.type]}</dd>
            </div>
            <div>
              <dt>{lab.fields.role}</dt>
              <dd>{lab.roles[p.role]}</dd>
            </div>
            <div>
              <dt>{lab.fields.status}</dt>
              <dd>
                <span className="d4-status" data-status={p.status}>
                  {lab.status[p.status]}
                </span>
              </dd>
            </div>
            <div className="is-full">
              <dt>{lab.fields.stack}</dt>
              <dd>{p.stack.join(", ")}</dd>
            </div>
          </dl>
          {link ? (
            <a className="d4-btn" href={link} target="_blank" rel="noopener noreferrer">
              {isRepo ? dict.ui.code : isReleases ? dict.ui.openRepo : dict.ui.visit}
              <span className="d4-sr"> ({name})</span>
              <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
                <path d="M7 13l6-6M8 6h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

// List mode: the same sheet in a native modal dialog (focus trap, Escape and inert page for free).
export function ProjectDialog({ id, dict, s, onClose }: { id: string; dict: Dict; s: D4Strings; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
    el?.querySelector<HTMLElement>("h2")?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="d4-dialog"
      aria-labelledby="d4-table-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <ProjectSheet id={id} dict={dict} s={s} onClose={() => ref.current?.close()} closeLabel={dict.ui.close} />
    </dialog>
  );
}
