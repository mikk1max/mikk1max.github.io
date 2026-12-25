"use client";

import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useMotionValueEvent } from "motion/react";
import { useEffect, useState } from "react";
import type { Dict } from "@/content/en";
import { langNames, langs, site, type Lang } from "@/content/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { extra } from "@/design/copy";
import { Approach } from "./Approach";
import { Contact, Packages } from "./Closing";
import { ProjectDialog } from "./Dialog";
import { Awards, Education } from "./Docs";
import { Hero } from "./Hero";
import { Experience, Proof, Tools } from "./People";
import { Projects } from "./Projects";
import { Services } from "./Services";
import { Work } from "./Work";
import { strings } from "./strings";
import { D2Provider, Icon, Magnetic } from "./ui";

function Bar({ lang, dict, active }: { lang: Lang; dict: Dict; active: string }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setLifted(v > 12));
  const nav = [
    { id: "work", label: dict.nav.work },
    { id: "approach", label: dict.nav.approach },
    { id: "services", label: dict.nav.services },
    { id: "experience", label: dict.nav.experience },
    { id: "projects", label: extra[lang].projects },
  ];
  const all = [
    ...nav,
    { id: "tools", label: dict.stack.title },
    { id: "proof", label: dict.proof.title },
    { id: "education", label: dict.education.title },
    { id: "awards", label: dict.awards.title },
    { id: "start", label: extra[lang].start },
    { id: "contact", label: dict.nav.contact },
  ];

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`d2-bar${lifted ? " is-lifted" : ""}${open ? " is-open" : ""}`}>
      <div className="d2-bar-in">
        <a className="d2-mark" href="#top" aria-label={`${site.name}, ${dict.footer.top}`}>
          <span className="d2-mark-dot" aria-hidden="true" />
          {site.name}
        </a>
        <nav className="d2-nav" aria-label={extra[lang].nav}>
          <ul>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
                  {active === n.id ? <motion.span layoutId="d2-nav-on" className="d2-nav-on" transition={{ type: "spring", stiffness: 400, damping: 36 }} /> : null}
                  <span>{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="d2-bar-tools">
          <ul className="d2-langs-switch" aria-label={dict.ui.language}>
            {langs.map((l) => (
              <li key={l}>
                <a href={`/${l}/alt/2/`} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined} title={langNames[l]}>
                  {l.toUpperCase()}
                  <span className="d2-sr"> ({langNames[l]})</span>
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle label={dict.ui.theme} />
          <Magnetic className="d2-bar-cta">
            <a className="d2-btn is-ink is-small" href="#contact">
              {dict.hero.primary}
            </a>
          </Magnetic>
          <button type="button" className="d2-icon-btn d2-menu-btn" aria-expanded={open} aria-controls="d2-menu" onClick={() => setOpen((v) => !v)} aria-label={open ? dict.ui.close : dict.ui.menu}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="d2-menu"
            className="d2-menu"
            aria-label={extra[lang].nav}
            initial={reduce ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            <ul>
              {all.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

const sections = ["work", "approach", "services", "experience", "tools", "proof", "education", "awards", "projects", "start", "contact"];

export function Home({ lang, dict }: { lang: Lang; dict: Dict }) {
  const [active, setActive] = useState("");
  const [tool, setToolState] = useState("React Native");
  const [open, setOpen] = useState<string | null>(null);
  const [opener, setOpener] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const els = sections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.5 && setActive("");
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  const onOpen = (id: string) => {
    setOpener(document.activeElement as HTMLElement | null);
    setOpen(id);
  };
  const pickTool = (t: string) => {
    setToolState(t);
    const el = document.getElementById("tools");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <D2Provider lang={lang} dict={dict}>
      <MotionConfig reducedMotion="user">
        <a className="d2-skip" href="#main">
          {dict.ui.skip}
        </a>
        <Bar lang={lang} dict={dict} active={active} />
        <main id="main" className="d2-main">
          <Hero onTool={pickTool} />
          <Work onOpen={onOpen} />
          <Approach />
          <Services />
          <Experience />
          <Tools tool={tool} setTool={setToolState} onOpen={onOpen} />
          <Proof />
          <Education />
          <Awards />
          <Projects onOpen={onOpen} />
          <Packages />
          <Contact />
        </main>
        <footer className="d2-foot">
          <p>{dict.footer.rights}</p>
          <p>{strings[lang].built}</p>
          <a href="#top">{dict.footer.top}</a>
        </footer>
        {open ? (
          <ProjectDialog
            id={open}
            onClose={() => {
              setOpen(null);
              opener?.focus();
            }}
          />
        ) : null}
      </MotionConfig>
    </D2Provider>
  );
}
