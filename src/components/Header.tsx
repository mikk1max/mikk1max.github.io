"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { langNames, langs, type Lang } from "@/content/site";
import type { Dict } from "@/content/en";

const ids = ["work", "approach", "services", "experience", "contact"] as const;

export function Header({ lang, dict }: { lang: Lang; dict: Dict }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const remember = (l: Lang) => {
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`}>
      <a className="skip" href="#main">
        {dict.ui.skip}
      </a>
      <a className="brand" href="#top" aria-label="Maksym Shepeta">
        Maksym Shepeta
      </a>
      <nav className="nav" aria-label="Main">
        {ids.map((id) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
            {dict.nav[id]}
          </a>
        ))}
      </nav>
      <div className="langs" role="group" aria-label={dict.ui.language}>
        {langs.map((l) => (
          <a
            key={l}
            href={`/${l}/`}
            hrefLang={l}
            lang={l}
            title={langNames[l]}
            aria-current={l === lang ? "true" : undefined}
            onClick={() => remember(l)}
          >
            {l.toUpperCase()}
          </a>
        ))}
      </div>
      <button
        className="menu-btn"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? dict.ui.close : dict.ui.menu}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {ids.map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {dict.nav[id]}
              </a>
            ))}
            <div className="langs langs-m" role="group" aria-label={dict.ui.language}>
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
