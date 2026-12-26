"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { langNames, langs, site, type Lang } from "@/content/site";
import { extra } from "./copy";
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

const ICONS = {
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  github:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
};

// Links to the profiles and the e-mail address, as icons in the sidebar and as labelled buttons in the phone menu.
function Socials({
  dict,
  labelled = false,
  className = "",
}: {
  dict: Dict;
  labelled?: boolean;
  className?: string;
}) {
  const links = [
    {
      key: "linkedin",
      href: site.linkedin,
      label: dict.contact.linkedin,
      ext: true,
    },
    { key: "github", href: site.github, label: "GitHub", ext: true },
    {
      key: "mail",
      href: `mailto:${site.email}`,
      label: dict.hero.primary,
      ext: false,
    },
  ] as const;
  return (
    <ul className={`db-social${labelled ? " is-labelled" : ""} ${className}`}>
      {links.map((l) => (
        <li key={l.key}>
          <a
            className="db-social-link"
            href={l.href}
            aria-label={l.label}
            title={l.label}
            {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {l.key === "mail" ? (
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="5" width="19" height="14" rx="1" />
                <path d="m3 6.5 9 7 9-7" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={ICONS[l.key]} />
              </svg>
            )}
            {labelled ? <span>{l.label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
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

  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > window.innerHeight * 1.2);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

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
        <p className="db-avail">
          <span className="db-avail-dot" aria-hidden="true" />
          {dict.hero.status}
        </p>
        <Socials dict={dict} className="db-rail-socials" />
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
          <Socials dict={dict} labelled className="db-menu-socials" />
        </div>
      </header>
      <a
        href="#top"
        className={`db-top${showTop ? " is-on" : ""}`}
        aria-label={extra[lang].top}
        title={extra[lang].top}
        tabIndex={showTop ? 0 : -1}
        aria-hidden={showTop ? undefined : true}
      >
        <svg
          viewBox="0 0 12 14"
          width="14"
          height="16"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M6 13V2M1.5 6.5 6 2l4.5 4.5" />
        </svg>
      </a>
    </>
  );
}
