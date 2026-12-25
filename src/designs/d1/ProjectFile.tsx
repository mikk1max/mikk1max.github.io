"use client";

import { useEffect, useRef, useState } from "react";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { demoData, projectById } from "@/content/site";
import { shots } from "@/content/shots";
import { fill, projectName, projectPath, useWs } from "./model";
import { FactsCode, StackCode } from "./facts";
import { Arrow } from "./ui";

// A project opened as a file in its own tab: screens, facts, stack and links.
export function ProjectFile({ id }: { id: string }) {
  const { dict, s } = useWs();
  const p = projectById(id);
  const name = projectName(dict, id);
  const item = (dict.projects.items as Record<string, { name: string; text: string }>)[id];
  const work = (dict.work.items as Record<string, { kicker: string; body: string } | undefined>)[id];
  const shot = shots[id];
  const total = shot?.screens ?? 0;
  const [screen, setScreen] = useState(1);
  const title = useRef<HTMLHeadingElement>(null);
  const lab = dict.projects.labels;
  const v = dict.ui.viewer;
  const counter = fill(v.screens, { n: screen, total });
  const go = (to: number) => setScreen(((to - 1 + total) % total) + 1);
  const releases = p.url?.includes("/releases");
  const note = (demoData as readonly string[]).includes(id) ? dict.ui.demoNote : dict.ui.screenNote;

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
  }, []);

  return (
    <article className="d1-file-view d1-panel" aria-labelledby="d1-pf-title">
      <header className="d1-pf-head">
        <p className="d1-file" aria-hidden="true">
          <span>{projectPath(id)}</span>
        </p>
        <p className="d1-kicker">{work?.kicker ?? `${lab.types[p.type]}, ${p.year}`}</p>
        <h2 id="d1-pf-title" ref={title} tabIndex={-1} className="d1-h2">
          {name}
        </h2>
        <p className="d1-lede">{work?.body ?? item.text}</p>
        <div className="d1-actions">
          {p.url ? (
            <a className="d1-btn" href={p.url} target="_blank" rel="noopener noreferrer">
              {releases ? dict.ui.openRepo : dict.ui.visit}
              <Arrow />
            </a>
          ) : null}
          {p.repo ? (
            <a className="d1-btn" href={p.repo} target="_blank" rel="noopener noreferrer">
              {dict.ui.code}
              <Arrow />
            </a>
          ) : null}
        </div>
      </header>

      {shot ? (
        <div
          className="d1-pf-stage"
          onKeyDown={(e) => {
            if ((e.target as HTMLElement).closest('[role="slider"]') || total < 2) return;
            if (e.key === "ArrowRight") go(screen + 1);
            else if (e.key === "ArrowLeft") go(screen - 1);
          }}
        >
          <DeviceShowcase id={id} screen={screen} alt={`${name}, ${counter}`} labels={v} priority />
          <div className="d1-pager">
            <p className="d1-cap">{note}</p>
            {total > 1 ? (
              <div className="d1-pager-ctl" role="group" aria-label={s.viewer}>
                <button type="button" className="d1-icon-btn" onClick={() => go(screen - 1)} aria-label={v.prev}>
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M10 3L5 8l5 5" />
                  </svg>
                </button>
                <span className="d1-pager-dots">
                  {Array.from({ length: total }, (_, i) => (
                    <button key={i} type="button" aria-label={fill(v.screens, { n: i + 1, total })} aria-current={i + 1 === screen ? "true" : undefined} onClick={() => setScreen(i + 1)} />
                  ))}
                </span>
                <span className="d1-pager-count" aria-live="polite">
                  {counter}
                </span>
                <button type="button" className="d1-icon-btn" onClick={() => go(screen + 1)} aria-label={v.next}>
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 3l5 5-5 5" />
                  </svg>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="d1-pf-code">
        <FactsCode id={id} />
        <StackCode id={id} />
      </div>
    </article>
  );
}
