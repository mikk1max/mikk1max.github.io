"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { langNames, langs, projects, site, type Lang } from "@/content/site";
import { shots } from "@/content/shots";
import { variantHref } from "@/lib/variants";
import type { CStrings } from "./strings";
import { applyTheme } from "./theme";

type Cmd = { id: string; group: string; label: string; hint?: string; keys: string; run: () => void };

const fold = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

// Subsequence match: every typed letter must appear in order. Contiguous runs and word starts score higher.
function score(q: string, text: string) {
  if (!q) return 1;
  const t = fold(text);
  let ti = 0;
  let s = 0;
  let run = 0;
  for (const ch of q) {
    const at = t.indexOf(ch, ti);
    if (at < 0) return -1;
    run = at === ti ? run + 1 : 0;
    s += 1 + run * 2 + (at === 0 || t[at - 1] === " " ? 3 : 0) - Math.min(at - ti, 6) * 0.1;
    ti = at + 1;
  }
  return s;
}

export function Palette({
  open,
  onClose,
  lang,
  dict,
  s,
  onProject,
  onCopy,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  dict: Dict;
  s: CStrings;
  onProject: (id: string) => void;
  onCopy: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);

  const cmds = useMemo<Cmd[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    const sections: [string, string][] = [
      ["top", dict.hero.title],
      ["work", dict.work.title],
      ["approach", dict.nav.approach],
      ["services", dict.nav.services],
      ["experience", dict.nav.experience],
      ["stack", dict.stack.title],
      ["proof", dict.proof.title],
      ["education", dict.education.title],
      ["projects", dict.projects.title],
      ["contact", dict.nav.contact],
    ];
    const out: Cmd[] = sections.map(([id, label]) => ({ id: `go-${id}`, group: s.groups.go, label: id === "top" ? dict.footer.top : label, keys: label, run: go(id) }));
    for (const p of projects) {
      const t = dict.projects.items[p.id as keyof typeof dict.projects.items];
      if (p.id in shots) out.push({ id: `p-${p.id}`, group: s.groups.project, label: t.name, hint: p.year, keys: `${t.role} ${p.stack.join(" ")}`, run: () => onProject(p.id) });
      else if (p.url) out.push({ id: `p-${p.id}`, group: s.groups.project, label: t.name, hint: p.year, keys: `${t.role} ${p.stack.join(" ")}`, run: () => window.open(p.url, "_blank", "noopener,noreferrer") });
    }
    for (const l of langs) {
      out.push({
        id: `l-${l}`,
        group: s.groups.language,
        label: langNames[l],
        hint: l === lang ? "✓" : l,
        keys: `${l} ${dict.ui.language}`,
        run: () => {
          try {
            localStorage.setItem("lang", l);
          } catch {}
          if (l !== lang) window.location.assign(variantHref("c", l));
        },
      });
    }
    out.push(
      { id: "t-light", group: s.groups.theme, label: s.themeLight, keys: "light", run: () => applyTheme("light") },
      { id: "t-dark", group: s.groups.theme, label: s.themeDark, keys: "dark", run: () => applyTheme("dark") },
      { id: "t-system", group: s.groups.theme, label: s.themeSystem, keys: "system auto", run: () => applyTheme("system") },
      { id: "a-copy", group: s.groups.actions, label: dict.ui.copy, hint: site.email, keys: "email mail", run: onCopy },
      { id: "a-mail", group: s.groups.actions, label: `${dict.hero.primary}`, hint: site.email, keys: "email mail write", run: () => (window.location.href = `mailto:${site.email}`) },
      { id: "a-in", group: s.groups.actions, label: s.linkedin, keys: "linkedin", run: () => window.open(site.linkedin, "_blank", "noopener,noreferrer") },
      { id: "a-gh", group: s.groups.actions, label: s.github, keys: "github", run: () => window.open(site.github, "_blank", "noopener,noreferrer") },
    );
    return out;
  }, [dict, s, lang, onProject, onCopy]);

  const groups = useMemo(() => {
    const query = fold(q.trim());
    const scored = cmds
      .map((c) => ({ c, sc: Math.max(score(query, c.label), score(query, `${c.label} ${c.keys}`) * 0.8, score(query, c.group) * 0.5) }))
      .filter((x) => x.sc > 0);
    const order: string[] = [];
    for (const { c } of scored) if (!order.includes(c.group)) order.push(c.group);
    const best = (g: string) => Math.max(...scored.filter((x) => x.c.group === g).map((x) => x.sc));
    if (query) order.sort((a, b) => best(b) - best(a));
    return order.map((g) => ({
      name: g,
      items: scored
        .filter((x) => x.c.group === g)
        .sort((a, b) => (query ? b.sc - a.sc : 0))
        .map((x) => x.c),
    }));
  }, [cmds, q]);
  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      setQ("");
      setIdx(0);
      el.showModal();
    } else if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    list.current?.querySelector(`[data-i="${idx}"]`)?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  const run = (c: Cmd | undefined) => {
    if (!c) return;
    onClose();
    window.setTimeout(c.run, 30);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => (flat.length ? (i + 1) % flat.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => (flat.length ? (i - 1 + flat.length) % flat.length : 0));
    } else if (e.key === "Home" && e.ctrlKey) setIdx(0);
    else if (e.key === "Enter") {
      e.preventDefault();
      run(flat[idx]);
    }
  };

  let n = -1;
  return (
    <dialog
      ref={ref}
      className="pal"
      aria-label={s.paletteTitle}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="pal-box" onKeyDown={onKey}>
        <div className="pal-top">
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="9" cy="9" r="5.2" />
            <path d="m13 13 3.6 3.6" />
          </svg>
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="dc-pal-list"
            aria-activedescendant={flat[idx] ? `dc-opt-${flat[idx].id}` : undefined}
            aria-autocomplete="list"
            aria-label={s.paletteTitle}
            placeholder={s.placeholder}
            value={q}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
          />
          <kbd>esc</kbd>
        </div>
        <div className="pal-list" id="dc-pal-list" role="listbox" aria-label={s.paletteTitle} ref={list}>
          {flat.length === 0 && <p className="pal-empty">{s.empty}</p>}
          {groups.map((g, gi) => (
            <div key={g.name} role="group" aria-labelledby={`dc-g-${gi}`} className="pal-group">
              <div className="pal-gh" id={`dc-g-${gi}`}>
                {g.name}
              </div>
              {g.items.map((c) => {
                n += 1;
                const i = n;
                return (
                  <div
                    key={c.id}
                    id={`dc-opt-${c.id}`}
                    role="option"
                    data-i={i}
                    aria-selected={i === idx}
                    className="pal-opt"
                    onPointerMove={() => idx !== i && setIdx(i)}
                    onClick={() => run(c)}
                  >
                    <span className="pal-l">{c.label}</span>
                    {c.hint && <span className="pal-h">{c.hint}</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className="pal-foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {s.hintNav}
          </span>
          <span>
            <kbd>↵</kbd> {s.hintSelect}
          </span>
          <span>
            <kbd>esc</kbd> {s.hintClose}
          </span>
        </div>
      </div>
    </dialog>
  );
}
