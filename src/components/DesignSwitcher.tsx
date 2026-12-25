"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/content/site";
import styles from "./DesignSwitcher.module.css";

const designs = [
  { id: "0", name: "Index" },
  { id: "1", name: "Workspace" },
  { id: "2", name: "Bento" },
  { id: "3", name: "Chapters" },
  { id: "4", name: "Canvas" },
];

const href = (id: string, lang: Lang) => (id === "0" ? `/${lang}/` : `/${lang}/alt/${id}/`);

// A small fixed control to compare the five complete designs on the same language.
// It sits outside every design's styles on purpose, and can be folded away.
export function DesignSwitcher({ lang, current }: { lang: Lang; current: string }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("design-switcher");
      // Read after hydration, so the server markup and the first client render match.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen(saved ? saved === "open" : window.innerWidth > 900);
    } catch {}
  }, []);
  const toggle = () => {
    setOpen((o) => {
      try {
        localStorage.setItem("design-switcher", o ? "closed" : "open");
      } catch {}
      return !o;
    });
  };
  return (
    <nav className={styles.root} aria-label="Design">
      {open ? (
        <>
          {designs.map((d) => (
            <a key={d.id} href={href(d.id, lang)} aria-current={d.id === current ? "page" : undefined}>
              <span className={styles.key}>{d.id}</span>
              <span className={styles.name}>{d.name}</span>
            </a>
          ))}
          <button type="button" onClick={toggle} aria-label="Hide design switcher" className={styles.fold}>
            ×
          </button>
        </>
      ) : (
        <button type="button" onClick={toggle} className={styles.chip} aria-label="Show design switcher">
          Design {current}
        </button>
      )}
    </nav>
  );
}
