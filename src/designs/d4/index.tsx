"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { langNames, langs, site, type Lang } from "@/content/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { DesignProps } from "../registry";
import { BoardCtx, type BoardCtxValue } from "./board";
import { Approach, Awards, Contact, Education, Experience, Intro, Ledger, Proof, Services, Start, Tools, Work } from "./content";
import { d4Fonts } from "./fonts";
import { Stage, type StageApi, type ZoneInfo } from "./stage";
import { strings } from "./strings";
import { ProjectDialog } from "./table";
import "./d4.css";

type Mode = "list" | "board";
const MODE_KEY = "d4-mode";

// Runs before the page is painted: when the board will be shown, the linear version is kept
// invisible until React has switched modes, so there is no flash of the list. A timer lifts the
// cover in any case, so the content can never stay hidden.
const BOOT = `try{var m=localStorage.getItem("${MODE_KEY}");if(innerWidth>=900&&(m==="board"||(!m&&!matchMedia("(prefers-reduced-motion: reduce)").matches))){var d=document.documentElement;d.classList.add("d4-boot");setTimeout(function(){d.classList.remove("d4-boot")},3000)}}catch(e){}`;

export default function D4({ lang, dict }: DesignProps) {
  const s = strings[lang];
  const [mode, setMode] = useState<Mode>("list");
  const [canBoard, setCanBoard] = useState(false);
  const [reduce, setReduce] = useState(true);
  const [dialog, setDialog] = useState<{ id: string; opener: HTMLElement } | null>(null);
  const api = useRef<StageApi | null>(null);
  const board = mode === "board";

  const zones: ZoneInfo[] = useMemo(
    () => [
      { id: "intro", label: s.intro },
      { id: "work", label: dict.nav.work, key: "1" },
      { id: "approach", label: dict.nav.approach, key: "2" },
      { id: "services", label: dict.nav.services, key: "3" },
      { id: "experience", label: dict.nav.experience, key: "4" },
      { id: "tools", label: dict.stack.title, key: "5" },
      { id: "proof", label: dict.proof.title, key: "6" },
      { id: "education", label: dict.education.title, key: "7" },
      { id: "awards", label: dict.awards.title, key: "8" },
      { id: "projects", label: dict.projects.title, key: "9" },
      { id: "start", label: s.start },
      { id: "contact", label: dict.nav.contact },
    ],
    [dict, s],
  );
  const keyOf = (id: string) => zones.find((z) => z.id === id)?.key;

  // Board only on wide screens, without reduced motion, unless the visitor chose otherwise.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 900px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(MODE_KEY);
    } catch {}
    const sync = (first?: boolean) => {
      setCanBoard(wide.matches);
      setReduce(rm.matches);
      if (!wide.matches) setMode("list");
      else if (first && (stored === "board" || (!stored && !rm.matches))) setMode("board");
    };
    sync(true);
    document.documentElement.classList.remove("d4-boot");
    const onChange = () => sync();
    wide.addEventListener("change", onChange);
    rm.addEventListener("change", onChange);
    return () => {
      wide.removeEventListener("change", onChange);
      rm.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("d4-on-board", board);
    return () => html.classList.remove("d4-on-board");
  }, [board]);

  const choose = (m: Mode) => {
    setMode(m);
    try {
      localStorage.setItem(MODE_KEY, m);
    } catch {}
    if (m === "list") window.scrollTo(0, 0);
  };

  const listCtx = useMemo<BoardCtxValue>(
    () => ({
      board: false,
      reduce: true,
      scale: () => 1,
      offsets: { current: {} },
      saveOffset: () => {},
      resetNonce: 0,
      raise: () => 1,
      openProject: (id, opener) => setDialog({ id, opener }),
      flyToZone: (id) => document.getElementById(`d4-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }),
      pointerBusyRef: { current: false },
    }),
    [],
  );

  const langLinks = (
    <ul className="d4-langlinks">
      {langs.map((l: Lang) => (
        <li key={l}>
          <a href={`/${l}/alt/4/`} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined} aria-label={langNames[l]}>
            {l.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  );

  const content = (
    <>
      <Intro dict={dict} s={s} />
      <Work dict={dict} s={s} n={keyOf("work")} />
      <Approach dict={dict} s={s} n={keyOf("approach")} />
      <Services dict={dict} s={s} n={keyOf("services")} />
      <Experience dict={dict} s={s} n={keyOf("experience")} />
      <Tools dict={dict} s={s} n={keyOf("tools")} />
      <Proof dict={dict} s={s} n={keyOf("proof")} />
      <Education dict={dict} s={s} n={keyOf("education")} />
      <Awards dict={dict} s={s} n={keyOf("awards")} />
      <Ledger dict={dict} s={s} n={keyOf("projects")} />
      <Start dict={dict} s={s} n={keyOf("start")} />
      <Contact dict={dict} s={s} n={keyOf("contact")} langLinks={langLinks} />
    </>
  );

  return (
    <div className={`d4 ${d4Fonts} ${board ? "is-board" : "is-list"}`}>
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <a className="d4-skip" href="#main">
        {dict.ui.skip}
      </a>
      <header className="d4-head">
        <a
          className="d4-brand"
          href="#d4-intro"
          onClick={(e) => {
            if (!board) return;
            e.preventDefault();
            api.current?.flyToZone("intro");
          }}
        >
          <span className="d4-brand-dot" aria-hidden="true" />
          {site.name}
        </a>
        <div className="d4-head-tools">
          {canBoard ? (
            <div className="d4-seg" role="group" aria-label={s.view}>
              <button type="button" aria-pressed={board} onClick={() => choose("board")}>
                <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                  <rect x="2.5" y="3.5" width="6" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(-6 5.5 6)" />
                  <rect x="11" y="3" width="6.5" height="7" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(5 14 6.5)" />
                  <rect x="4" y="11.5" width="9" height="5.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(2 8.5 14)" />
                </svg>
                {s.board}
              </button>
              <button type="button" aria-pressed={!board} onClick={() => choose("list")}>
                <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                  <path d="M3 5h14M3 10h14M3 15h9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                {s.list}
              </button>
            </div>
          ) : null}
          <ZoneMenu
            zones={zones}
            label={s.goTo}
            board={board}
            onGo={(id) => api.current?.flyToZone(id)}
            extra={<div className="d4-menu-langs">{langLinks}</div>}
          />
          <nav className="d4-head-langs" aria-label={dict.ui.language}>
            {langLinks}
          </nav>
          <ThemeToggle label={dict.ui.theme} />
        </div>
      </header>

      {board ? (
        <Stage zones={zones} s={s} dict={dict} reduce={reduce} apiRef={api}>
          {content}
        </Stage>
      ) : (
        <BoardCtx.Provider value={listCtx}>
          <main id="main" className="d4-list" tabIndex={-1}>
            {content}
          </main>
          <footer className="d4-foot">
            <p>{dict.footer.rights}</p>
            <p>{s.built}</p>
            <a className="d4-link" href="#d4-intro">
              {dict.footer.top}
            </a>
          </footer>
          {dialog ? (
            <ProjectDialog
              id={dialog.id}
              dict={dict}
              s={s}
              onClose={() => {
                const el = dialog.opener;
                setDialog(null);
                el.focus();
              }}
            />
          ) : null}
        </BoardCtx.Provider>
      )}
    </div>
  );
}

// "Go to": every zone, numbered with its key. On the board it flies the camera, in the list it scrolls.
function ZoneMenu({ zones, label, board, onGo, extra }: { zones: ZoneInfo[]; label: string; board: boolean; onGo: (id: string) => void; extra: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    root.current?.querySelector<HTMLElement>(".d4-menu a")?.focus();
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="d4-zonemenu" ref={root}>
      <button ref={btn} type="button" className="d4-menu-btn" aria-expanded={open} aria-controls="d4-zone-list" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <rect x="3" y="3" width="5.5" height="5.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11.5" y="3" width="5.5" height="5.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="3" y="11.5" width="5.5" height="5.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {label}
      </button>
      {open ? (
        <div className="d4-menu" id="d4-zone-list">
          <ol
            onKeyDown={(e) => {
              if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
              e.preventDefault();
              const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("a"));
              const i = items.indexOf(document.activeElement as HTMLElement);
              const n = (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
              items[n]?.focus();
            }}
          >
            {zones.map((z) => (
              <li key={z.id}>
                <a
                  href={`#d4-${z.id}`}
                  onClick={(e) => {
                    setOpen(false);
                    if (board) {
                      e.preventDefault();
                      onGo(z.id);
                    }
                  }}
                >
                  {board ? (
                    <span className="d4-menu-key" aria-hidden="true">
                      {z.key ?? ""}
                    </span>
                  ) : null}
                  {z.label}
                </a>
              </li>
            ))}
          </ol>
          {extra}
        </div>
      ) : null}
    </div>
  );
}
