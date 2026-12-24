"use client";

import { useMemo, useState } from "react";
import type { Dict } from "@/content/en";
import { projects, type ProjectStatus } from "@/content/site";
import { shots } from "@/content/shots";
import type { CStrings } from "./strings";
import { Pop } from "./ui";

type Filter = "all" | ProjectStatus;
const yearKey = (y: string) => parseInt(y, 10);

export function Projects({ dict, s, onOpen }: { dict: Dict; s: CStrings; onOpen: (id: string) => void }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [dir, setDir] = useState<"desc" | "asc">("desc");

  const counts = useMemo(
    () => ({
      all: projects.length,
      live: projects.filter((p) => p.status === "live").length,
      building: projects.filter((p) => p.status === "building").length,
      private: projects.filter((p) => p.status === "private").length,
    }),
    [],
  );
  const rows = useMemo(() => {
    const f = projects.filter((p) => filter === "all" || p.status === filter);
    return [...f].sort((a, b) => (dir === "desc" ? yearKey(b.year) - yearKey(a.year) : yearKey(a.year) - yearKey(b.year)));
  }, [filter, dir]);

  const label: Record<ProjectStatus, string> = { live: s.live, building: dict.ui.soon, private: dict.ui.privateWork };
  const chips: { id: Filter; text: string }[] = [
    { id: "all", text: s.all },
    { id: "live", text: s.live },
    { id: "building", text: dict.ui.soon },
    { id: "private", text: dict.ui.privateWork },
  ];

  return (
    <section className="sec" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="projects-h">{dict.projects.title}</h2>
          <p>{dict.projects.intro}</p>
        </header>
        <div className="chipbar" role="group" aria-label={s.filterBy}>
          {chips.map((c) => (
            <button key={c.id} type="button" className="fchip" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.text}
              <span className="mono">{counts[c.id]}</span>
            </button>
          ))}
        </div>
        <Pop className="ptable" role="table" aria-label={dict.projects.title} aria-rowcount={rows.length + 1}>
          <div className="prow phead" role="row">
            <div role="columnheader">{s.cols.project}</div>
            <div role="columnheader" aria-sort={dir === "desc" ? "descending" : "ascending"}>
              <button type="button" className="sort" onClick={() => setDir((d) => (d === "desc" ? "asc" : "desc"))} aria-label={`${s.sortYear}: ${dir === "desc" ? s.oldest : s.newest}`}>
                {s.cols.year}
                <span aria-hidden="true">{dir === "desc" ? "↓" : "↑"}</span>
              </button>
            </div>
            <div role="columnheader">{s.cols.role}</div>
            <div role="columnheader">{s.cols.stack}</div>
            <div role="columnheader">{s.cols.status}</div>
            <div role="columnheader" aria-hidden="true" />
          </div>
          {rows.map((p) => {
            const t = dict.projects.items[p.id as keyof typeof dict.projects.items];
            const hasShots = p.id in shots;
            const open = hasShots ? () => onOpen(p.id) : undefined;
            return (
              <div key={p.id} className="prow" role="row" data-open={hasShots || undefined} onClick={open}>
                <div role="cell" className="pc-name">
                  <strong>{t.name}</strong>
                  <span>{t.text}</span>
                </div>
                <div role="cell" className="mono pc-year">
                  {p.year}
                </div>
                <div role="cell" className="pc-role">
                  {t.role}
                </div>
                <div role="cell" className="mono pc-stack">
                  {p.stack.join(", ")}
                </div>
                <div role="cell" className="pc-status" data-s={p.status}>
                  <span className="sdot" aria-hidden="true" />
                  {label[p.status]}
                </div>
                <div role="cell" className="pc-act">
                  {hasShots ? (
                    <button type="button" className="act" onClick={(e) => (e.stopPropagation(), onOpen(p.id))} aria-label={`${dict.ui.viewer.open}: ${t.name}`}>
                      {dict.ui.viewer.open}
                    </button>
                  ) : p.url ? (
                    <a className="act" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.id === "rent" ? dict.ui.openRepo : dict.ui.visit}: ${t.name}`}>
                      {p.id === "rent" ? dict.ui.openRepo : dict.ui.visit}
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </Pop>
      </div>
    </section>
  );
}
