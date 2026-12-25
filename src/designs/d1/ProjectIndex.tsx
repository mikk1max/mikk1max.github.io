"use client";

import { useMemo, useState } from "react";
import { projectKinds, projects, type ProjectKind } from "@/content/site";
import { fill, useWs } from "./model";
import { Arrow, Head, Section } from "./ui";

const FOLD = 10;
const norm = (x: string) =>
  x
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l");

// Every project, filterable by origin and by a text query over name, description and stack.
export function ProjectIndex() {
  const { dict, s, openProject } = useWs();
  const lab = dict.projects.labels;
  const items = dict.projects.items as Record<string, { name: string; text: string }>;
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);

  const matching = useMemo(() => {
    const n = norm(q.trim());
    return projects.filter((p) => {
      if (kind !== "all" && p.kind !== kind) return false;
      if (!n) return true;
      const t = items[p.id];
      return norm(`${t.name} ${t.text} ${p.stack.join(" ")} ${p.year} ${lab.types[p.type]}`).includes(n);
    });
  }, [kind, q, items, lab.types]);

  const folded = !all && !q && matching.length > FOLD;
  const shown = folded ? matching.slice(0, FOLD) : matching;
  const count = (k: ProjectKind | "all") => projects.filter((p) => k === "all" || p.kind === k).length;

  return (
    <Section id="projects" className="d1-projects">
      <Head id="projects" title={dict.projects.title} intro={dict.projects.intro} />
      <div className="d1-filter">
        <div className="d1-seg" role="group" aria-label={lab.fields.type}>
          {(["all", ...projectKinds] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => {
                setKind(k);
                setAll(false);
              }}
            >
              {k === "all" ? lab.all : lab.kinds[k]}
              <span className="d1-seg-n">{count(k)}</span>
            </button>
          ))}
        </div>
        <label className="d1-find">
          <span className="d1-sr">{s.filter}</span>
          <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M13 13l4.5 4.5" />
          </svg>
          <input type="search" value={q} placeholder={s.filter} onChange={(e) => setQ(e.target.value)} autoComplete="off" spellCheck={false} />
        </label>
        <p className="d1-filter-n" aria-live="polite">
          {fill(s.shown, { n: matching.length, total: projects.length })}
        </p>
      </div>

      <div className="d1-table" role="table" aria-label={dict.projects.title}>
        <div className="d1-tr d1-th" role="row">
          <span role="columnheader" />
          <span role="columnheader">{dict.projects.title}</span>
          <span role="columnheader">
            {lab.fields.type}, {lab.fields.role.toLowerCase()}
          </span>
          <span role="columnheader">{lab.fields.status}</span>
          <span role="columnheader">{lab.fields.stack}</span>
          <span role="columnheader">
            <span className="d1-sr">{dict.ui.visit}</span>
          </span>
        </div>
        {shown.length === 0 ? <p className="d1-empty">{s.noResults}</p> : null}
        {shown.map((p) => {
          const t = items[p.id];
          const link = p.url ?? p.repo;
          const label = p.url ? (p.url.includes("/releases") ? dict.ui.openRepo : dict.ui.visit) : dict.ui.code;
          return (
            <div key={p.id} className="d1-tr" role="row">
              <span role="cell" className="d1-td-year">
                {p.year}
              </span>
              <span role="cell" className="d1-td-name">
                <button type="button" className="d1-open" onClick={() => openProject(p.id)}>
                  {t.name}
                </button>
                <span className="d1-td-text">{t.text}</span>
              </span>
              <span role="cell" className="d1-td-meta">
                {lab.types[p.type]}
                <span className="d1-td-role">{lab.roles[p.role]}</span>
              </span>
              <span role="cell" className="d1-td-meta">
                <span className="d1-st" data-status={p.status}>
                  <i aria-hidden="true" />
                  {lab.status[p.status]}
                </span>
              </span>
              <span role="cell" className="d1-td-stack">
                {p.stack.join(", ")}
              </span>
              <span role="cell" className="d1-td-link">
                {link ? (
                  <a className="d1-icon-btn" href={link} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${t.name}`} title={label}>
                    <Arrow />
                  </a>
                ) : null}
              </span>
            </div>
          );
        })}
      </div>
      {!q && matching.length > FOLD ? (
        <button type="button" className="d1-more" onClick={() => setAll(!all)} aria-expanded={all}>
          {all ? lab.showLess : fill(lab.showAll, { n: matching.length })}
        </button>
      ) : null}
    </Section>
  );
}
