"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { projectById, typesOf } from "@/content/site";
import { shots } from "@/content/shots";
import { DeviceShowcase } from "@/components/DeviceShowcase";

// A native <dialog>: focus is trapped, Escape closes it and the page behind is inert.
// The screens of the project can be paged with the arrows, the buttons or the dots.
// With `from` (the rect of whatever opened it) the dialog grows out of that element.
export function ProjectDialog({ id, dict, onClose, from }: { id: string; dict: Dict; onClose: () => void; from?: DOMRect }) {
  const ref = useRef<HTMLDialogElement>(null);
  const project = projectById(id);
  const t = dict.projects.items[id as keyof typeof dict.projects.items];
  const lab = dict.projects.labels;
  const total = shots[id].screens;
  const [screen, setScreen] = useState(1);
  const labels = dict.ui.viewer;
  const counter = labels.screens.replace("{n}", String(screen)).replace("{total}", String(total));

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) {
      el.showModal();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (from && !reduce) {
        const to = el.getBoundingClientRect();
        const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
        el.animate(
          [
            { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`, opacity: 0.6 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 560, easing: ease },
        );
        el.querySelector(".db-dlg-body")?.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: 620, easing: ease });
      }
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
    // The opening animation runs once, from the rect it was opened with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (to: number) => setScreen(((to - 1 + total) % total) + 1);

  return (
    <dialog
      ref={ref}
      className={`db-dlg${from ? " is-grow" : ""}`}
      aria-labelledby="dlg-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest('[role="slider"]')) return;
        if (e.key === "ArrowRight" || e.key === "PageDown") {
          e.preventDefault();
          go(screen + 1);
        } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
          e.preventDefault();
          go(screen - 1);
        }
      }}
    >
      <div className="db-dlg-body">
        <header className="db-dlg-head">
          <div>
            <p className="db-dlg-meta">
              {project.year} · {typesOf(project).map((t) => lab.types[t]).join(" + ")} · {lab.roles[project.role]}
            </p>
            <h3 id="dlg-title" className="db-dlg-title">
              {t.name}
            </h3>
          </div>
          <button type="button" className="db-dlg-close" onClick={() => ref.current?.close()} aria-label={labels.close}>
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="db-dlg-stage">
          <DeviceShowcase id={id} screen={screen} alt={`${t.name}, ${counter}`} labels={labels} priority />
          {total > 1 ? (
            <>
              <button type="button" className="db-dlg-arrow is-prev" onClick={() => go(screen - 1)} aria-label={labels.prev}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button type="button" className="db-dlg-arrow is-next" onClick={() => go(screen + 1)} aria-label={labels.next}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          ) : null}
        </div>

        {total > 1 ? (
          <div className="db-dlg-pager">
            <p className="db-dlg-count" aria-live="polite">
              {counter}
            </p>
            <div className="db-dlg-dots">
              {Array.from({ length: total }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={labels.screens.replace("{n}", String(i + 1)).replace("{total}", String(total))}
                  aria-current={i + 1 === screen ? "true" : undefined}
                  onClick={() => setScreen(i + 1)}
                />
              ))}
            </div>
          </div>
        ) : null}

        <div className="db-dlg-foot">
          <p className="db-dlg-text">{t.text}</p>
          <p className="db-dlg-stack">{project.stack.join(", ")}</p>
          {project.url || project.repo ? (
            <a className="db-btn" href={project.url ?? project.repo} target="_blank" rel="noopener noreferrer">
              {project.url ? dict.ui.visit : dict.ui.code}
              <span className="db-sr"> ({t.name})</span>
            </a>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
