"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { langNames, langs, site, type Lang } from "@/content/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export type NavItem = { id: string; label: string };

// A language popover that scales to any number of languages: a disclosure button and a list of links.
function LangSwitch({
  lang,
  label,
  up = false,
  inline = false,
}: {
  lang: Lang;
  label: string;
  up?: boolean;
  inline?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const links = () =>
    Array.from(root.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      e.stopPropagation();
      setOpen(false);
      btn.current?.focus();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    if (!open) setOpen(true);
    requestAnimationFrame(() => {
      const items = links();
      if (!items.length) return;
      const i = items.indexOf(document.activeElement as HTMLAnchorElement);
      const next =
        e.key === "ArrowDown"
          ? (i + 1) % items.length
          : (i - 1 + items.length) % items.length;
      items[
        i === -1 ? (e.key === "ArrowDown" ? 0 : items.length - 1) : next
      ].focus();
    });
  };

  return (
    <div
      className={`db-lang${inline ? " is-inline" : ""}`}
      ref={root}
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={btn}
        type="button"
        className="db-lang-btn"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="db-sr">{label}: </span>
        <span className="db-lang-long">{langNames[lang]}</span>
        <span className="db-lang-short" aria-hidden="true">
          {lang}
        </span>
        <svg
          viewBox="0 0 12 8"
          width="11"
          height="8"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="m1 1.5 5 5 5-5" />
        </svg>
      </button>
      <ul
        id={listId}
        className={`db-lang-list${up ? " is-up" : ""}`}
        hidden={!open}
      >
        {langs.map((l) => (
          <li key={l}>
            <a
              href={`/${l}/`}
              lang={l}
              hrefLang={l}
              aria-current={l === lang ? "true" : undefined}
              onClick={() => {
                try {
                  localStorage.setItem("lang", l);
                } catch {}
              }}
            >
              {langNames[l]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Progress({ axis }: { axis: "x" | "y" }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    mass: 0.4,
  });
  const v = reduce ? scrollYProgress : smooth;
  return (
    <motion.span
      aria-hidden="true"
      className={`db-prog is-${axis}`}
      style={axis === "x" ? { scaleX: v } : { scaleY: v }}
    />
  );
}

export function Chrome({
  lang,
  dict,
  items,
  active,
}: {
  lang: Lang;
  dict: Dict;
  items: NavItem[];
  active: string;
}) {
  const [menu, setMenu] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  const current = items.find((i) => i.id === active);

  return (
    <>
      <aside className="db-rail">
        <a href="#top" className="db-name">
          {site.name}
        </a>
        <nav aria-label={dict.ui.menu}>
          <ul>
            {items.map((i) => (
              <li key={i.id}>
                <a
                  href={`#${i.id}`}
                  className="db-rail-link"
                  aria-current={i.id === active ? "location" : undefined}
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="db-rail-tools">
          <LangSwitch lang={lang} label={dict.ui.language} up />
          <ThemeToggle label={dict.ui.theme} />
        </div>
        <Progress axis="y" />
      </aside>

      <header className="db-bar">
        <a href="#top" className="db-name">
          {site.name}
        </a>
        <span className="db-bar-here" aria-hidden="true">
          {current?.label}
        </span>
        <div className="db-bar-tools">
          <span className="db-bar-extras">
            <LangSwitch lang={lang} label={dict.ui.language} />
            <ThemeToggle label={dict.ui.theme} />
          </span>
          <button
            ref={toggle}
            type="button"
            className="db-menu-btn"
            aria-expanded={menu}
            aria-controls="db-menu"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? dict.ui.close : dict.ui.menu}
          </button>
        </div>
        <Progress axis="x" />
        <div id="db-menu" ref={panel} className="db-menu" hidden={!menu}>
          <div className="db-menu-tools">
            <LangSwitch lang={lang} label={dict.ui.language} inline />
            <ThemeToggle label={dict.ui.theme} />
          </div>
          <nav aria-label={dict.ui.menu}>
            <ul>
              {items.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`} onClick={() => setMenu(false)}>
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
