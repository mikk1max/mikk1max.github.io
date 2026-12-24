"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { langNames, langs, site, type Lang } from "@/content/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { variantHref } from "@/lib/variants";
import type { CStrings } from "./strings";
import { Chev } from "./ui";

export function LangSwitcher({ lang, label }: { lang: Lang; label: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const cur = wrap.current?.querySelector<HTMLElement>("a[aria-current='true']");
    cur?.focus();
    const down = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      btn.current?.focus();
      return;
    }
    const items = Array.from(wrap.current?.querySelectorAll<HTMLElement>("a") ?? []);
    const i = items.indexOf(document.activeElement as HTMLElement);
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (step && i >= 0) {
      e.preventDefault();
      items[(i + step + items.length) % items.length].focus();
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      items[e.key === "Home" ? 0 : items.length - 1].focus();
    }
  };

  return (
    <div
      className="lang"
      ref={wrap}
      onKeyDown={onKey}
      onBlur={(e) => {
        if (open && !wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={btn}
        type="button"
        className="hbtn lang-btn"
        aria-expanded={open}
        aria-controls="dc-lang-list"
        aria-label={`${label}: ${langNames[lang]}`}
        title={label}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="lang-code">{lang}</span>
        <Chev />
      </button>
      {open && (
        <ul id="dc-lang-list" className="lang-pop">
          {langs.map((l) => (
            <li key={l}>
              <a
                href={variantHref("c", l)}
                lang={l}
                hrefLang={l}
                aria-current={l === lang ? "true" : undefined}
                onClick={() => {
                  try {
                    localStorage.setItem("lang", l);
                  } catch {}
                }}
              >
                <span>{langNames[l]}</span>
                <span className="lang-key">{l}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const links = ["work", "approach", "services", "experience", "projects", "contact"] as const;

export function Header({
  lang,
  dict,
  s,
  kbd,
  onPalette,
  active,
}: {
  lang: Lang;
  dict: Dict;
  s: CStrings;
  kbd: string;
  onPalette: () => void;
  active: string;
}) {
  const label = (k: (typeof links)[number]) => (k === "projects" ? dict.projects.title : dict.nav[k]);
  return (
    <header className="hdr">
      <div className="hdr-in">
        <a className="brand" href="#top" aria-label={site.name}>
          {site.name}
        </a>
        <nav className="hnav" aria-label={dict.ui.menu}>
          {links.map((k) => (
            <a key={k} href={`#${k}`} aria-current={active === k ? "location" : undefined}>
              {label(k)}
            </a>
          ))}
        </nav>
        <div className="hright">
          <button type="button" className="hbtn pal-btn" onClick={onPalette} aria-label={`${s.search}, ${kbd}`} aria-haspopup="dialog">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <circle cx="9" cy="9" r="5.2" />
              <path d="m13 13 3.6 3.6" />
            </svg>
            <span className="pal-btn-t">{s.search}</span>
            <kbd>{kbd}</kbd>
          </button>
          <LangSwitcher lang={lang} label={dict.ui.language} />
          <ThemeToggle label={dict.ui.theme} />
        </div>
      </div>
    </header>
  );
}
