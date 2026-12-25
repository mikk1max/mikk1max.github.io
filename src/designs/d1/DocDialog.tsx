"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { credentials } from "@/content/credentials";
import { useWs } from "./model";

// A scan of a diploma, certificate or award, opened as a preview with its document links.
export function DocDialog({ id, name, onClose }: { id: string; name: string; onClose: () => void }) {
  const { dict } = useWs();
  const ref = useRef<HTMLDialogElement>(null);
  const c = credentials[id];
  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);
  if (!c?.image) return null;
  return (
    <dialog ref={ref} className="d1-doc" aria-labelledby="d1-doc-title" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div className="d1-doc-in">
        <div className="d1-doc-head">
          <h2 id="d1-doc-title">{name}</h2>
          <div className="d1-doc-actions">
            {c.online ? (
              <a className="d1-link" href={c.online} target="_blank" rel="noopener noreferrer">
                {dict.ui.viewer.online}
              </a>
            ) : null}
            {c.pdf ? (
              <a className="d1-link" href={c.pdf} target="_blank" rel="noopener noreferrer">
                {dict.ui.viewer.pdf}
              </a>
            ) : null}
            <button type="button" className="d1-icon-btn" onClick={() => ref.current?.close()} aria-label={dict.ui.viewer.close} autoFocus>
              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>
        <div className="d1-doc-img">
          <Image src={c.image} alt={name} width={1400} height={1400} sizes="(max-width: 900px) 92vw, 60rem" style={{ width: "auto", height: "auto" }} />
        </div>
      </div>
    </dialog>
  );
}
