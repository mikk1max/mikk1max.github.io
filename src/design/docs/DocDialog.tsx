"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Dict } from "@/content/en";
import { credentials } from "@/content/credentials";
import type { Lang } from "@/content/site";
import { docStrings } from "./strings";

export type Doc = { id: string; name: string; detail: string; when: string; kind?: string };

// A native <dialog> like the project one: focus is trapped, Escape closes it, the arrows page
// through the documents of the group. Shows the scan large, what it is, and the link to the file.
export function DocDialog({
  items,
  index,
  onIndex,
  onClose,
  dict,
  lang,
}: {
  items: readonly Doc[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  dict: Dict;
  lang: Lang;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const labels = dict.ui.viewer;
  const t = docStrings[lang];
  const total = items.length;
  const e = items[index];
  const c = credentials[e.id];
  const go = (to: number) => onIndex((to + total) % total);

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
      className="db-dlg ds-dlg"
      aria-labelledby="doc-title"
      onClose={onClose}
      onClick={(ev) => {
        if (ev.target === ref.current) ref.current?.close();
      }}
      onKeyDown={(ev) => {
        if (total < 2) return;
        if (ev.key === "ArrowRight" || ev.key === "PageDown") {
          ev.preventDefault();
          go(index + 1);
        } else if (ev.key === "ArrowLeft" || ev.key === "PageUp") {
          ev.preventDefault();
          go(index - 1);
        }
      }}
    >
      <div className="db-dlg-body">
        <header className="db-dlg-head">
          <div>
            <p className="db-dlg-meta">
              {[e.kind, e.when, e.detail].filter(Boolean).join(" · ")}
            </p>
            <h3 id="doc-title" className="db-dlg-title">
              {e.name}
            </h3>
          </div>
          <button type="button" className="db-dlg-close" onClick={() => ref.current?.close()} aria-label={labels.close}>
            <span aria-hidden="true">×</span>
          </button>
        </header>

        {c?.image ? (
          <div className="db-dlg-stage ds-stage">
            <Image
              key={e.id}
              className={`ds-scan${c.wide ? " is-wide" : ""}`}
              src={c.image}
              alt={`${e.name}, ${e.detail}`}
              width={c.wide ? 1400 : 990}
              height={c.wide ? 1017 : 1400}
              sizes="(min-width: 900px) 60rem, 94vw"
              priority
            />
            {total > 1 ? (
              <>
                <button type="button" className="db-dlg-arrow is-prev" onClick={() => go(index - 1)} aria-label={labels.prev}>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <button type="button" className="db-dlg-arrow is-next" onClick={() => go(index + 1)} aria-label={labels.next}>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            ) : null}
          </div>
        ) : null}

        <div className="db-dlg-foot ds-foot">
          <p className="db-dlg-count" aria-live="polite">
            {t.counter(index + 1, total)}
          </p>
          <span className="ds-links">
            {c?.online ? (
              <a className="db-btn" href={c.online} target="_blank" rel="noopener noreferrer">
                {labels.online}
                <span className="db-sr"> ({e.name})</span>
              </a>
            ) : null}
            {c?.pdf ? (
              <a className="db-btn" href={c.pdf} target="_blank" rel="noopener noreferrer">
                {labels.pdf}
                <span className="db-sr"> ({e.name})</span>
              </a>
            ) : null}
          </span>
        </div>
      </div>
    </dialog>
  );
}
