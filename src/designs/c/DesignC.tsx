"use client";

import { MotionConfig } from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dict } from "@/content/en";
import { site, type Lang } from "@/content/site";
import { ProjectDialog } from "@/components/ProjectDialog";
import { Bento } from "./Bento";
import { Contact, Footer } from "./Contact";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Lab } from "./Lab";
import { Palette } from "./Palette";
import { Projects } from "./Projects";
import { strings } from "./strings";

const spy = ["top", "work", "approach", "services", "experience", "projects", "contact"];

export function DesignC({ lang, dict }: { lang: Lang; dict: Dict }) {
  const s = strings[lang];
  const [palette, setPalette] = useState(false);
  const [project, setProject] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const kbd = useSyncExternalStore(
    () => () => {},
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K"),
    () => "Ctrl K",
  );
  const [active, setActive] = useState("");
  const timer = useRef<number>(0);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((o) => !o);
        return;
      }
      const t = e.target as HTMLElement;
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    const els = spy.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = site.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }, []);

  const openPalette = useCallback(() => setPalette(true), []);
  const closePalette = useCallback(() => setPalette(false), []);
  const openProject = useCallback((id: string) => setProject(id), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="dc">
        <a className="skip" href="#main">
          {dict.ui.skip}
        </a>
        <Header lang={lang} dict={dict} s={s} kbd={kbd} onPalette={openPalette} active={active} />
        <main id="main">
          <Hero dict={dict} s={s} kbd={kbd} onPalette={openPalette} />
          <Lab dict={dict} s={s} />
          <Bento dict={dict} s={s} />
          <Projects dict={dict} s={s} onOpen={openProject} />
          <Contact dict={dict} copied={copied} onCopy={copy} />
        </main>
        <Footer dict={dict} s={s} />
        {project && <ProjectDialog id={project} dict={dict} onClose={() => setProject(null)} />}
        <Palette open={palette} onClose={closePalette} lang={lang} dict={dict} s={s} onProject={openProject} onCopy={copy} />
      </div>
    </MotionConfig>
  );
}
