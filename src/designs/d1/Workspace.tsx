"use client";

import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { flagship, langs, site, type Lang } from "@/content/site";
import type { PackageId } from "@/content/packages";
import { strings } from "./strings";
import { files, FileIcon, projectName, projectPath, sectionLabel, useWs, WorkspaceContext, type Ctx, type SectionId } from "./model";
import { Palette } from "./Palette";
import { Minimap } from "./Minimap";
import { DocDialog } from "./DocDialog";
import { ProjectFile } from "./ProjectFile";
import { Intro } from "./Intro";
import { Work } from "./Work";
import { Approach, Experience, Proof, Services } from "./Story";
import { Tools } from "./Tools";
import { Awards, Education } from "./Education";
import { ProjectIndex } from "./ProjectIndex";
import { Contact, Start } from "./Contact";

export type Theme = "light" | "dark";

// Follows the host's html[data-theme] and, without a stored choice, the system setting.
function useTheme(): [Theme | null, (t: Theme) => void] {
  const [theme, setThemeState] = useState<Theme | null>(null);
  useEffect(() => {
    const html = document.documentElement;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const read = () => {
      const t = html.dataset.theme;
      setThemeState(t === "dark" || (t !== "light" && mq.matches) ? "dark" : "light");
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    mq.addEventListener("change", read);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", read);
    };
  }, []);
  const set = useCallback((t: Theme) => {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("theme", t);
    } catch {}
  }, []);
  return [theme, set];
}

function useIsMac() {
  const [mac, setMac] = useState(true);
  useEffect(() => {
    const id = window.setTimeout(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)), 0);
    return () => window.clearTimeout(id);
  }, []);
  return mac;
}

export function ThemeIcon({ theme }: { theme: Theme | null }) {
  return theme === "light" ? (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M16.5 11.6A6.75 6.75 0 0 1 8.4 3.5a6.75 6.75 0 1 0 8.1 8.1Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="10" cy="10" r="3.4" />
      <path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M4.7 15.3 6 14M14 6l1.3-1.3" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="M13 13l4.5 4.5" />
    </svg>
  );
}

const langCode: Record<Lang, string> = { en: "EN", pl: "PL", uk: "UK" };

// The file tree: every section is a file, the selected work is a folder of project files.
function Tree({ section, onTab, onGo, onOpen, active, markId }: { section: SectionId; onTab: boolean; onGo: (id: SectionId) => void; onOpen: (id: string) => void; active: string; markId: string }) {
  const { dict, s } = useWs();
  const reduce = useReducedMotion();
  return (
    <ul className="d1-tree" role="list">
      {files.map((f) => {
        const on = onTab && section === f.id;
        return (
          <li key={f.id}>
            <a
              href={`#d1-${f.id}`}
              className="d1-row"
              aria-current={on ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onGo(f.id);
              }}
            >
              {on ? <motion.i layoutId={markId} className="d1-row-mark" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 42 }} /> : null}
              <FileIcon ext={f.ext} />
              <span className="d1-row-label">{sectionLabel(f.id, dict, s)}</span>
            </a>
            {f.id === "work" ? (
              <ul className="d1-tree d1-tree-sub" role="list">
                {flagship.map((id) => (
                  <li key={id}>
                    <button type="button" className="d1-row is-file" aria-current={active === id ? "page" : undefined} onClick={() => onOpen(id)}>
                      <FileIcon ext="tsx" />
                      <span className="d1-row-label">{projectName(dict, id)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function Workspace({ lang, dict }: { lang: Lang; dict: Dict }) {
  const s = strings[lang];
  const reduce = useReducedMotion();
  const [theme, setTheme] = useTheme();
  const mac = useIsMac();
  const [tabs, setTabs] = useState<string[]>([]);
  const [active, setActive] = useState<string>("readme");
  const [section, setSection] = useState<SectionId>("intro");
  const [palette, setPalette] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [tool, setTool] = useState<string | null>(null);
  const [pkg, setPkg] = useState<PackageId | "other">("website");
  const [doc, setDoc] = useState<{ id: string; name: string } | null>(null);
  const saved = useRef(0);
  const pending = useRef<"restore" | "top" | SectionId | null>(null);
  const onReadme = active === "readme";

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const el = document.getElementById(`d1-${id}`);
      if (!el) return;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      const h = el.querySelector<HTMLElement>("[data-focus]");
      h?.focus({ preventScroll: true });
    },
    [reduce],
  );

  const goTo = useCallback(
    (id: SectionId) => {
      setSheet(false);
      if (active !== "readme") {
        pending.current = id;
        setActive("readme");
      } else scrollToSection(id);
    },
    [active, scrollToSection],
  );

  const openProject = useCallback(
    (id: string) => {
      setSheet(false);
      if (active === "readme") saved.current = window.scrollY;
      setTabs((t) => (t.includes(id) ? t : [...t, id]));
      pending.current = "top";
      setActive(id);
    },
    [active],
  );

  const activate = (id: string) => {
    if (id === active) return;
    if (active === "readme") saved.current = window.scrollY;
    pending.current = id === "readme" ? "restore" : "top";
    setActive(id);
  };

  const closeTab = (id: string) => {
    const i = tabs.indexOf(id);
    const next = tabs.filter((x) => x !== id);
    setTabs(next);
    if (active === id) {
      const to = next[i - 1] ?? next[i] ?? "readme";
      pending.current = to === "readme" ? "restore" : "top";
      setActive(to);
      requestAnimationFrame(() => document.getElementById(`d1-tab-${to}`)?.focus());
    }
  };

  useLayoutEffect(() => {
    const p = pending.current;
    pending.current = null;
    if (!p) return;
    if (p === "restore") window.scrollTo(0, saved.current);
    else if (p === "top") window.scrollTo(0, 0);
    else {
      window.scrollTo(0, saved.current);
      requestAnimationFrame(() => scrollToSection(p));
    }
  }, [active, scrollToSection]);

  const pickTool = useCallback(
    (t: string | null, scroll = false) => {
      setTool(t);
      if (scroll) goTo("tools");
    },
    [goTo],
  );

  // Scroll-linked position: the file in view is highlighted in the tree, the breadcrumb and the status bar.
  useEffect(() => {
    if (!onReadme) return;
    const els = files.map((f) => document.getElementById(`d1-${f.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSection(e.target.id.replace("d1-", "") as SectionId);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onReadme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const ctx: Ctx = useMemo(
    () => ({ lang, dict, s, openProject, goTo, pickTool, tool, pkg, setPkg, openDoc: (id, name) => setDoc({ id, name }) }),
    [lang, dict, s, openProject, goTo, pickTool, tool, pkg],
  );

  const current = files.find((f) => f.id === section)!;
  const crumb = onReadme ? (section === "work" ? "work/index.tsx" : current.file) : projectPath(active);
  const nextTheme: Theme = theme === "dark" ? "light" : "dark";
  const toggleTheme = () => setTheme(nextTheme);
  const kbd = mac ? "⌘K" : "Ctrl K";
  const tabLabel = (id: string) => (id === "readme" ? "README.md" : projectName(dict, id));

  return (
    <WorkspaceContext.Provider value={ctx}>
      <div className={`d1-ws${onReadme ? "" : " is-file"}${tabs.length ? " has-tabs" : ""}`}>
        <a className="d1-skip" href="#d1-main">
          {dict.ui.skip}
        </a>

        <header className="d1-top">
          <a className="d1-brand" href="#d1-intro" onClick={(e) => (e.preventDefault(), goTo("intro"))}>
            <span className="d1-brand-mark" aria-hidden="true">
              MS
            </span>
            <span className="d1-brand-name">{site.name}</span>
          </a>
          <p className="d1-crumb" aria-live="off">
            <span>portfolio</span>
            <span className="d1-crumb-sep" aria-hidden="true">
              /
            </span>
            <span className="d1-crumb-file">{crumb}</span>
          </p>
          <div className="d1-top-tools">
            <button type="button" className="d1-search" onClick={() => setPalette(true)} aria-haspopup="dialog" aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}>
              <SearchIcon />
              <span className="d1-search-label">{s.search}</span>
              <kbd>{kbd}</kbd>
            </button>
            <nav className="d1-langs" aria-label={dict.ui.language}>
              {langs.map((l) => (
                <a key={l} href={`/${l}/alt/1/`} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
                  {langCode[l]}
                </a>
              ))}
            </nav>
            <button type="button" className="d1-icon-btn d1-theme" onClick={toggleTheme} aria-label={theme ? s.themeTo[nextTheme] : dict.ui.theme} title={theme ? s.themeTo[nextTheme] : dict.ui.theme}>
              <ThemeIcon theme={theme} />
            </button>
          </div>
        </header>

        <aside className="d1-side" aria-label={s.explorer}>
          <p className="d1-side-head">{s.explorer}</p>
          <nav aria-label={s.explorer}>
            <p className="d1-side-root">
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              portfolio
            </p>
            <Tree section={section} onTab={onReadme} onGo={goTo} onOpen={openProject} active={active} markId="d1-side-mark" />
          </nav>
          <div className="d1-side-foot">
            <p className="d1-side-avail">
              <i className="d1-dot" aria-hidden="true" />
              {s.openToWork}
            </p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span className="d1-side-links">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </span>
          </div>
        </aside>

        <div className="d1-editor">
          <div className="d1-tabs" role="tablist" aria-label={s.openFiles}>
            {["readme", ...tabs].map((id) => {
              const on = id === active;
              return (
                <div key={id} className={`d1-tab${on ? " is-on" : ""}`}>
                  <button
                    type="button"
                    role="tab"
                    id={`d1-tab-${id}`}
                    aria-selected={on}
                    aria-controls="d1-panel"
                    tabIndex={on ? 0 : -1}
                    className="d1-tab-btn"
                    onClick={() => activate(id)}
                    onKeyDown={(e) => {
                      const all = ["readme", ...tabs];
                      const k = all.indexOf(id);
                      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                      if (d) {
                        e.preventDefault();
                        const n = all[(k + d + all.length) % all.length];
                        activate(n);
                        document.getElementById(`d1-tab-${n}`)?.focus();
                      } else if ((e.key === "Delete" || e.key === "Backspace") && id !== "readme") {
                        e.preventDefault();
                        closeTab(id);
                      }
                    }}
                  >
                    <FileIcon ext={id === "readme" ? "md" : "tsx"} />
                    <span>{tabLabel(id)}</span>
                  </button>
                  {id !== "readme" ? (
                    <button type="button" className="d1-tab-x" onClick={() => closeTab(id)} aria-label={`${s.closeTab}: ${tabLabel(id)}`}>
                      <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                        <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                    </button>
                  ) : null}
                  {on ? <motion.i layoutId="d1-tab-mark" className="d1-tab-mark" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 600, damping: 45 }} /> : null}
                </div>
              );
            })}
          </div>

          <main id="d1-main" className="d1-main" tabIndex={-1}>
            <div id="d1-panel" role="tabpanel" aria-labelledby={`d1-tab-${active}`}>
              <div className="d1-readme d1-panel" hidden={!onReadme}>
                <Intro />
                <Work />
                <Approach />
                <Services />
                <Experience />
                <Tools />
                <Proof />
                <Education />
                <Awards />
                <ProjectIndex />
                <Start />
                <Contact />
                <footer className="d1-foot">
                  <p>{dict.footer.rights}</p>
                  <p>{s.built}</p>
                  <a href="#d1-intro" onClick={(e) => (e.preventDefault(), goTo("intro"))}>
                    {dict.footer.top}
                  </a>
                </footer>
              </div>
              {!onReadme ? <ProjectFile key={active} id={active} /> : null}
            </div>
          </main>
        </div>

        {onReadme ? <Minimap label={s.pageMap} /> : null}

        <div className="d1-status">
          <a className="d1-status-item is-avail" href={`mailto:${site.email}`}>
            <i className="d1-dot" aria-hidden="true" />
            <span>{s.openToWork}</span>
            <span className="d1-status-mail">{site.email}</span>
          </a>
          <span className="d1-status-item d1-status-sec">{onReadme ? sectionLabel(section, dict, s) : projectName(dict, active)}</span>
          <span className="d1-status-spacer" />
          <button type="button" className="d1-status-item" onClick={() => setPalette(true)}>
            {langCode[lang]}
            <span className="d1-sr"> {dict.ui.language}</span>
          </button>
          <button type="button" className="d1-status-item" onClick={toggleTheme} aria-label={theme ? s.themeTo[nextTheme] : dict.ui.theme}>
            {theme ? dict.ui.viewer[theme] : ""}
          </button>
          <button type="button" className="d1-status-item" onClick={() => setPalette(true)}>
            {kbd}
            <span className="d1-sr"> {s.search}</span>
          </button>
        </div>

        <nav className="d1-bar" aria-label={s.files}>
          <button type="button" className="d1-bar-btn" onClick={() => setSheet(true)} aria-haspopup="dialog">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M3 5h14M3 10h14M3 15h9" />
            </svg>
            <span className="d1-sr">{s.files}</span>
          </button>
          <button type="button" className="d1-bar-now" onClick={() => setPalette(true)} aria-haspopup="dialog">
            <span className="d1-bar-file">{crumb}</span>
            <span className="d1-bar-label">{onReadme ? sectionLabel(section, dict, s) : projectName(dict, active)}</span>
          </button>
          <button type="button" className="d1-bar-btn" onClick={() => setPalette(true)} aria-haspopup="dialog">
            <SearchIcon />
            <span className="d1-sr">{s.search}</span>
          </button>
          <button type="button" className="d1-bar-btn" onClick={toggleTheme} aria-label={theme ? s.themeTo[nextTheme] : dict.ui.theme}>
            <ThemeIcon theme={theme} />
          </button>
        </nav>

        {sheet ? (
          <Sheet title={s.files} closeLabel={dict.ui.close} onClose={() => setSheet(false)}>
            <Tree section={section} onTab={onReadme} onGo={goTo} onOpen={openProject} active={active} markId="d1-sheet-mark" />
            <nav className="d1-sheet-langs" aria-label={dict.ui.language}>
              {langs.map((l) => (
                <a key={l} href={`/${l}/alt/1/`} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
                  {langCode[l]}
                </a>
              ))}
            </nav>
          </Sheet>
        ) : null}

        {palette ? <Palette onClose={() => setPalette(false)} theme={theme} setTheme={setTheme} /> : null}
        {doc ? <DocDialog id={doc.id} name={doc.name} onClose={() => setDoc(null)} /> : null}
      </div>
    </WorkspaceContext.Provider>
  );
}

// A bottom sheet on phones for the file tree.
function Sheet({ title, closeLabel, onClose, children }: { title: string; closeLabel: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);
  return (
    <dialog ref={ref} className="d1-sheet" aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div className="d1-sheet-in">
        <div className="d1-sheet-head">
          <p>{title}</p>
          <button type="button" className="d1-icon-btn" onClick={() => ref.current?.close()} aria-label={closeLabel}>
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
