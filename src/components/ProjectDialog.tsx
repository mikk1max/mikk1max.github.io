"use client";

import { useEffect, useRef } from "react";
import type { Dict } from "@/content/en";
import { demoData, projectById } from "@/content/site";
import { Viewer } from "./Viewer";
import "./viewer.css";

// A native <dialog>: focus is trapped, Escape closes it and the page behind is inert.
export function ProjectDialog({ id, dict, onClose }: { id: string; dict: Dict; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const project = projectById(id);
  const t = dict.projects.items[id as keyof typeof dict.projects.items];
  const note = (demoData as readonly string[]).includes(id) ? dict.ui.demoNote : dict.ui.screenNote;

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="dlg"
      aria-labelledby="dlg-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="dlg-body">
        <header className="dlg-head">
          <div>
            <p className="dlg-meta">
              {project.year} · {t.role}
            </p>
            <h3 id="dlg-title" className="dlg-title">
              {t.name}
            </h3>
          </div>
          <button type="button" className="dlg-close" onClick={() => ref.current?.close()} aria-label={dict.ui.viewer.close}>
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <Viewer id={id} alt={`${t.name}: ${note.toLowerCase()}`} note={note} labels={dict.ui.viewer} />
        <div className="dlg-foot">
          <p className="dlg-text">{t.text}</p>
          <p className="dlg-stack">{project.stack.join(", ")}</p>
          {project.url && (
            <a className="dlg-link" href={project.url} target="_blank" rel="noopener noreferrer">
              {dict.ui.visit}
              <span className="dlg-sr"> ({t.name})</span>
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
