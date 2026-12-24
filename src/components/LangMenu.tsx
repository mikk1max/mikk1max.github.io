"use client";

import { useEffect, useId, useRef, useState } from "react";
import { langNames, langs, type Lang } from "@/content/site";

const remember = (l: Lang) => {
  try {
    localStorage.setItem("lang", l);
  } catch {}
};

function Globe() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="7.25" />
      <path d="M2.75 10h14.5M10 2.75c2.1 2.1 3.1 4.5 3.1 7.25s-1 5.15-3.1 7.25c-2.1-2.1-3.1-4.5-3.1-7.25s1-5.15 3.1-7.25Z" />
    </svg>
  );
}

// Dropdown for the header. Scales to any number of languages.
export function LangMenu({ lang, label }: { lang: Lang; label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        root.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const items = [...(root.current?.querySelectorAll<HTMLAnchorElement>("[role=menuitem]") ?? [])];
        const i = items.indexOf(document.activeElement as HTMLAnchorElement);
        const next = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
        items[next]?.focus();
        e.preventDefault();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang-menu" ref={root}>
      <button
        type="button"
        className="lang-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${label}: ${langNames[lang]}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Globe />
        <span>{lang.toUpperCase()}</span>
      </button>
      {open && (
        <div id={id} className="lang-pop" role="menu" aria-label={label}>
          {langs.map((l) => (
            <a
              key={l}
              role="menuitem"
              href={`/${l}/`}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              onClick={() => remember(l)}
            >
              <span>{langNames[l]}</span>
              <small>{l.toUpperCase()}</small>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// Plain wrapped list for the mobile menu.
export function LangList({ lang, label }: { lang: Lang; label: string }) {
  return (
    <div className="lang-list" role="group" aria-label={label}>
      {langs.map((l) => (
        <a
          key={l}
          href={`/${l}/`}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => remember(l)}
        >
          {langNames[l]}
        </a>
      ))}
    </div>
  );
}
