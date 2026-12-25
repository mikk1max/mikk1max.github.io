"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { projectKinds, projects, type Project, type ProjectKind, type ProjectStatus } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import { Icon, SectionHead, Sr, Status, Tile, useD2 } from "./ui";

type SortKey = "year" | "name" | "status";
const FOLD = 10;
const statusOrder: Record<ProjectStatus, number> = { live: 0, building: 1, delivered: 2 };
// "2025–26" sorts by its first year; ties keep the order of site.ts (newest first).
const yearOf = (p: Project) => parseInt(p.year, 10);

export function Projects({ onOpen }: { onOpen: (id: string) => void }) {
  const { dict, s } = useD2();
  const reduce = useReducedMotion();
  const lab = dict.projects.labels;
  const items = dict.projects.items as Record<string, { name: string; text: string }>;
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "year", dir: -1 });
  const [all, setAll] = useState(false);

  const order = new Map(projects.map((p, k) => [p.id, k]));
  const matching = projects
    .filter((p) => kind === "all" || p.kind === kind)
    .slice()
    .sort((a, b) => {
      let d = 0;
      if (sort.key === "year") d = (yearOf(a) - yearOf(b)) * sort.dir;
      if (sort.key === "name") d = items[a.id].name.localeCompare(items[b.id].name) * sort.dir;
      if (sort.key === "status") d = (statusOrder[a.status] - statusOrder[b.status]) * sort.dir;
      return d || order.get(a.id)! - order.get(b.id)!;
    });
  const shown = all ? matching : matching.slice(0, FOLD);
  const count = (k: ProjectKind | "all") => projects.filter((p) => k === "all" || p.kind === k).length;

  const head = (key: SortKey, label: string) => {
    const on = sort.key === key;
    return (
      <button type="button" className={`d2-th-btn${on ? " is-on" : ""}`} onClick={() => setSort((v) => (v.key === key ? { key, dir: v.dir === 1 ? -1 : 1 } : { key, dir: key === "year" ? -1 : 1 }))}>
        {label}
        <Sr> ({s.sortBy})</Sr>
        <motion.span className="d2-th-arrow" animate={{ rotate: on && sort.dir === -1 ? 180 : 0, opacity: on ? 1 : 0.35 }} aria-hidden="true">
          <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" />
          </svg>
        </motion.span>
      </button>
    );
  };
  const ariaSort = (key: SortKey) => (sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : undefined);

  return (
    <section id="projects" className="d2-section" aria-labelledby="projects-title">
      <SectionHead id="projects" title={dict.projects.title} intro={dict.projects.intro} />
      <Tile c={12} className="d2-index">
        <div className="d2-index-bar">
          <div className="d2-seg" role="radiogroup" aria-label={dict.projects.title}>
            {(["all", ...projectKinds] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={kind === k}
                onClick={() => {
                  setKind(k);
                  setAll(false);
                }}
              >
                {kind === k ? <motion.span layoutId="d2-kind-pill" className="d2-seg-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} /> : null}
                <span className="d2-seg-label">
                  {k === "all" ? lab.all : lab.kinds[k]}
                  <span className="d2-count">{count(k)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <table className="d2-table">
          <caption className="d2-sr">{dict.projects.title}</caption>
          <thead>
            <tr>
              <th scope="col" className="d2-col-thumb">
                <Sr>{dict.ui.screenNote}</Sr>
              </th>
              <th scope="col" aria-sort={ariaSort("name")} className="d2-col-name">
                {head("name", s.name)}
              </th>
              <th scope="col" aria-sort={ariaSort("year")} className="d2-col-year">
                {head("year", s.year)}
              </th>
              <th scope="col" className="d2-col-type">
                {lab.fields.type}
              </th>
              <th scope="col" className="d2-col-role">
                {lab.fields.role}
              </th>
              <th scope="col" className="d2-col-stack">
                {lab.fields.stack}
              </th>
              <th scope="col" aria-sort={ariaSort("status")} className="d2-col-status">
                {head("status", lab.fields.status)}
              </th>
              <th scope="col" className="d2-col-act">
                <Sr>{s.link}</Sr>
              </th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {shown.map((p) => {
                const t = items[p.id];
                const has = p.id in shots;
                const link = p.url ?? p.repo;
                const linkLabel = p.url ? (p.url.includes("github.com") ? dict.ui.openRepo : dict.ui.visit) : dict.ui.code;
                return (
                  <motion.tr
                    key={p.id}
                    layout={reduce ? false : "position"}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    className={has ? "has-shots" : ""}
                  >
                    <td className="d2-col-thumb">
                      <span className="d2-thumb" aria-hidden="true">
                        {has ? (
                          <Image src={shotSrc(p.id, "desktop", "light")} alt="" fill sizes="96px" />
                        ) : (
                          <Icon name={p.type === "mobile" ? "phone" : p.type === "tool" ? "terminal" : "browser"} size={20} />
                        )}
                      </span>
                    </td>
                    <th scope="row" className="d2-col-name">
                      {has ? (
                        <button type="button" className="d2-row-name" onClick={() => onOpen(p.id)}>
                          {t.name}
                          <Sr> ({dict.ui.viewer.open})</Sr>
                        </button>
                      ) : (
                        <span className="d2-row-name">{t.name}</span>
                      )}
                      <span className="d2-row-text">{t.text}</span>
                    </th>
                    <td className="d2-col-year">{p.year}</td>
                    <td className="d2-col-type">{lab.types[p.type]}</td>
                    <td className="d2-col-role">{lab.roles[p.role]}</td>
                    <td className="d2-col-stack">{p.stack.join(", ")}</td>
                    <td className="d2-col-status">
                      <Status status={p.status} label={lab.status[p.status]} />
                    </td>
                    <td className="d2-col-act">
                      {link ? (
                        <a className="d2-icon-btn is-link" href={link} target="_blank" rel="noopener noreferrer" aria-label={`${linkLabel} (${t.name})`} title={linkLabel}>
                          <Icon name={p.url && !p.url.includes("github.com") ? "out" : "terminal"} />
                        </a>
                      ) : null}
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>

        {matching.length > FOLD ? (
          <div className="d2-index-more">
            <button type="button" className="d2-btn is-quiet is-small" aria-expanded={all} onClick={() => setAll((v) => !v)}>
              {all ? lab.showLess : lab.showAll.replace("{n}", String(matching.length))}
            </button>
          </div>
        ) : null}
      </Tile>
    </section>
  );
}
