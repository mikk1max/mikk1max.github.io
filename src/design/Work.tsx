"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
import {
  flagship,
  projectById,
  typesOf,
  type FlagshipId,
} from "@/content/site";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { shots } from "@/content/shots";
// Only needed once a project is opened, so it stays out of the first download.
const ProjectDialog = dynamic(() =>
  import("./ProjectDialog").then((m) => m.ProjectDialog),
);
import { SectionHead } from "./primitives";

type Open = (id: string, el: HTMLElement) => void;

// Body, facts and actions of one project.
function Facts({
  id,
  dict,
  onOpen,
}: {
  id: FlagshipId;
  dict: Dict;
  onOpen: Open;
}) {
  const t = dict.work.items[id];
  const p = projectById(id);
  const more = shots[id].screens > 1;
  const lab = dict.projects.labels;
  const f = lab.fields;
  return (
    <>
      <p className="db-panel-body">{t.body}</p>
      <dl className="db-facts">
        <div>
          <dt>{f.type}</dt>
          <dd>
            {typesOf(p)
              .map((t) => lab.types[t])
              .join(" + ")}
          </dd>
        </div>
        <div>
          <dt>{f.stack}</dt>
          <dd>{p.stack.slice(0, 7).join(", ")}</dd>
        </div>
      </dl>
      <div className="db-panel-actions">
        {p.url ? (
          <a
            className="db-link"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.ui.visit}
            <span className="db-sr"> ({t.name})</span>
          </a>
        ) : null}
        {more ? (
          <button
            type="button"
            className="db-panel-more"
            onClick={(e) => onOpen(id, e.currentTarget)}
          >
            {dict.ui.viewer.open}
            <span className="db-sr"> ({t.name})</span>
          </button>
        ) : null}
      </div>
    </>
  );
}

// Sticky cards: native scrolling; each project settles and the next one slides over it.
function WorkCards({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  return (
    <ul className="db-cards">
      {flagship.map((id, k) => {
        const t = dict.work.items[id];
        return (
          <li key={id} style={{ ["--k" as string]: k }}>
            <div className="db-card">
              <div className="db-card-text">
                <h3 className="db-panel-name">{t.name}</h3>
                <p className="db-panel-kick">{t.kicker}</p>
                <Facts id={id} dict={dict} onOpen={onOpen} />
              </div>
              <div className="db-panel-view">
                <DeviceShowcase
                  id={id}
                  alt={t.name}
                  labels={dict.ui.viewer}
                  priority={k === 0}
                />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Work({ dict }: { dict: Dict }) {
  const [open, setOpen] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const onOpen: Open = (id, el) => {
    opener.current = el;
    setOpen(id);
  };
  return (
    <section id="work" className="db-section" aria-labelledby="work-title">
      <SectionHead id="work" title={dict.work.title} intro={dict.work.intro} />
      <WorkCards dict={dict} onOpen={onOpen} />
      {open ? (
        <ProjectDialog
          id={open}
          dict={dict}
          onClose={() => {
            setOpen(null);
            opener.current?.focus();
          }}
        />
      ) : null}
    </section>
  );
}
