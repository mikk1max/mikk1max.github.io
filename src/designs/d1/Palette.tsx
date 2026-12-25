"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { langNames, langs, projects, site, type Lang } from "@/content/site";
import { files, FileIcon, projectFile, projectName, sectionLabel, useWs, type Ext, type SectionId } from "./model";
import type { Theme } from "./Workspace";

type Act =
  | { kind: "section"; id: SectionId }
  | { kind: "project"; id: string }
  | { kind: "lang"; l: Lang }
  | { kind: "theme"; t: Theme }
  | { kind: "mail" }
  | { kind: "copy" }
  | { kind: "open"; url: string };
type Item = { id: string; group: string; label: string; hint: string; ext?: Ext; act: Act };

const norm = (x: string) =>
  x
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l");

// Cmd/Ctrl+K: jump to a section, open a project file, switch the language or the theme.
export function Palette({ onClose, theme, setTheme }: { onClose: () => void; theme: Theme | null; setTheme: (t: Theme) => void }) {
  const { dict, s, lang, goTo, openProject } = useWs();
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
    input.current?.focus();
  }, []);

  const close = () => ref.current?.close();

  const items: Item[] = useMemo(() => {
    const g = s.groups;
    const out: Item[] = [];
    for (const f of files) out.push({ id: `s-${f.id}`, group: g.sections, label: sectionLabel(f.id, dict, s), hint: f.file, ext: f.ext, act: { kind: "section", id: f.id } });
    for (const p of projects) out.push({ id: `p-${p.id}`, group: g.projects, label: projectName(dict, p.id), hint: projectFile(p.id), ext: "tsx", act: { kind: "project", id: p.id } });
    for (const l of langs) out.push({ id: `l-${l}`, group: g.language, label: langNames[l], hint: l === lang ? "✓" : l.toUpperCase(), act: { kind: "lang", l } });
    const next: Theme = theme === "dark" ? "light" : "dark";
    out.push({ id: "c-theme", group: g.commands, label: s.themeTo[next], hint: dict.ui.viewer[next], act: { kind: "theme", t: next } });
    out.push({ id: "c-mail", group: g.commands, label: s.mailCommand, hint: site.email, act: { kind: "mail" } });
    out.push({ id: "c-copy", group: g.commands, label: dict.ui.copy, hint: site.email, act: { kind: "copy" } });
    out.push({ id: "c-in", group: g.commands, label: dict.contact.linkedin, hint: "linkedin.com", act: { kind: "open", url: site.linkedin } });
    out.push({ id: "c-gh", group: g.commands, label: "GitHub", hint: "github.com/mikk1max", act: { kind: "open", url: site.github } });
    return out;
  }, [dict, s, lang, theme]);

  const run = (it: Item) => {
    const a = it.act;
    if (a.kind === "lang") {
      router.push(`/${a.l}/alt/1/`);
      close();
      return;
    }
    if (a.kind === "mail") {
      close();
      window.location.href = `mailto:${site.email}`;
      return;
    }
    if (a.kind === "open") {
      window.open(a.url, "_blank", "noopener");
      close();
      return;
    }
    close();
    requestAnimationFrame(() => {
      if (a.kind === "section") goTo(a.id);
      else if (a.kind === "project") openProject(a.id);
      else if (a.kind === "theme") setTheme(a.t);
      else if (a.kind === "copy") navigator.clipboard?.writeText(site.email).catch(() => {});
    });
  };

  const shown = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return items;
    return items.filter((it) => norm(`${it.label} ${it.hint} ${it.id.slice(2)} ${it.act.kind === "project" ? projects.find((p) => p.id === it.id.slice(2))?.stack.join(" ") : ""}`).includes(n));
  }, [items, q]);

  const cur = Math.min(sel, Math.max(0, shown.length - 1));

  useEffect(() => {
    list.current?.querySelector(`[data-i="${cur}"]`)?.scrollIntoView({ block: "nearest" });
  }, [cur]);

  return (
    <dialog ref={ref} className="d1-pal" aria-label={s.search} onClose={onClose} onClick={(e) => e.target === ref.current && close()}>
      <div className="d1-pal-in">
        <div className="d1-pal-field">
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M13 13l4.5 4.5" />
          </svg>
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="d1-pal-list"
            aria-activedescendant={shown[cur] ? `d1-pal-${shown[cur].id}` : undefined}
            aria-autocomplete="list"
            aria-label={s.search}
            placeholder={s.placeholder}
            value={q}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((cur + 1) % Math.max(1, shown.length));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((cur - 1 + shown.length) % Math.max(1, shown.length));
              } else if (e.key === "Enter") {
                e.preventDefault();
                if (shown[cur]) run(shown[cur]);
              }
            }}
          />
          <kbd className="d1-pal-esc">Esc</kbd>
        </div>
        <ul ref={list} id="d1-pal-list" role="listbox" aria-label={s.search} className="d1-pal-list">
          {shown.length === 0 ? <li className="d1-pal-empty">{s.noResults}</li> : null}
          {shown.map((it, i) => {
            const head = i === 0 || shown[i - 1].group !== it.group ? it.group : null;
            return (
              <li key={it.id} role="presentation">
                {head ? (
                  <p className="d1-pal-group" role="presentation">
                    {head}
                  </p>
                ) : null}
                <div
                  id={`d1-pal-${it.id}`}
                  role="option"
                  aria-selected={i === cur}
                  data-i={i}
                  className="d1-pal-opt"
                  onPointerMove={() => i !== cur && setSel(i)}
                  onClick={() => run(it)}
                >
                  {it.ext ? <FileIcon ext={it.ext} /> : <span className="d1-ficon is-blank" aria-hidden="true" />}
                  <span className="d1-pal-label">{it.label}</span>
                  <span className="d1-pal-hint">{it.hint}</span>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="d1-pal-keys" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {s.keys.move}
          </span>
          <span>
            <kbd>↵</kbd> {s.keys.run}
          </span>
          <span>
            <kbd>Esc</kbd> {dict.ui.close}
          </span>
        </p>
      </div>
    </dialog>
  );
}
