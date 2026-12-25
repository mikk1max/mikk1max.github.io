"use client";

import type { ReactNode } from "react";
import { files, FileIcon, type SectionId } from "./model";

// Syntax tokens. Colours are restrained: keys, strings and numbers each get one quiet hue.
export const K = ({ children }: { children: ReactNode }) => <span className="t-k">{children}</span>;
export const S = ({ children }: { children: ReactNode }) => <span className="t-s">&quot;{children}&quot;</span>;
export const N = ({ children }: { children: ReactNode }) => <span className="t-n">{children}</span>;
export const P = ({ children }: { children: ReactNode }) => <span className="t-p">{children}</span>;
export const C = ({ children }: { children: ReactNode }) => <span className="t-c">{children}</span>;
export const W = ({ children }: { children: ReactNode }) => <span className="t-w">{children}</span>;

// A code block with its own line numbers. Each entry of `lines` is one line.
export function Code({ lines, className, label }: { lines: ReactNode[]; className?: string; label?: string }) {
  return (
    <pre className={`d1-code${className ? ` ${className}` : ""}`} role={label ? "group" : undefined} aria-label={label}>
      <code>
        {lines.map((l, i) => (
          <span key={i} className="d1-cl">
            <span className="d1-cn" aria-hidden="true">
              {i + 1}
            </span>
            <span className="d1-cc">{l}</span>
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}

// The start of each section: a file divider, the heading and an optional intro.
export function Head({ id, title, intro, children }: { id: SectionId; title: string; intro?: string; children?: ReactNode }) {
  const f = files.find((x) => x.id === id)!;
  return (
    <header className="d1-head">
      <p className="d1-file" aria-hidden="true">
        <FileIcon ext={f.ext} />
        <span>{f.file}</span>
      </p>
      <h2 id={`d1-${id}-h`} className="d1-h2 ln" tabIndex={-1} data-focus>
        {title}
      </h2>
      {intro ? <p className="d1-lede ln">{intro}</p> : null}
      {children}
    </header>
  );
}

export function Section({ id, className, children }: { id: SectionId; className?: string; children: ReactNode }) {
  return (
    <section id={`d1-${id}`} className={`d1-sec${className ? ` ${className}` : ""}`} aria-labelledby={`d1-${id}-h`}>
      {children}
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="d1-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 11l6-6M6 5h5v5" />
    </svg>
  );
}

export const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
