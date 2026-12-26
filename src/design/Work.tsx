"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { flagship, projectById, typesOf, type FlagshipId } from "@/content/site";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { shots } from "@/content/shots";
import { ProjectDialog } from "./ProjectDialog";
import { Rise, Rule, SectionHead, Split } from "./primitives";
import { useReduce } from "./hooks";

type Open = (id: string, el: HTMLElement) => void;

// Body, facts and actions of one project.
function Facts({ id, dict, onOpen }: { id: FlagshipId; dict: Dict; onOpen: Open }) {
  const t = dict.work.items[id];
  const p = projectById(id);
  const more = shots[id].screens > 1;
  const lab = dict.projects.labels;
  const f = lab.fields;
  return (
    <>
      <p className="db-proj-body">{t.body}</p>
      <dl className="db-facts">
        <div>
          <dt>{f.type}</dt>
          <dd>{typesOf(p).map((t) => lab.types[t]).join(" + ")}</dd>
        </div>
        <div>
          <dt>{f.role}</dt>
          <dd>{lab.roles[p.role]}</dd>
        </div>
        <div>
          <dt>{f.stack}</dt>
          <dd>{p.stack.join(", ")}</dd>
        </div>
        <div>
          <dt>{f.status}</dt>
          <dd className="db-status" data-status={p.status}>
            {lab.status[p.status]}
          </dd>
        </div>
      </dl>
      <div className="db-actions">
        {more ? (
          <button type="button" className="db-btn is-ghost" onClick={(e) => onOpen(id, e.currentTarget)}>
            {dict.ui.viewer.open}
            <span className="db-sr"> ({t.name})</span>
          </button>
        ) : null}
        {p.url ? (
          <a className="db-link" href={p.url} target="_blank" rel="noopener noreferrer">
            {dict.ui.visit}
            <span className="db-sr"> ({t.name})</span>
          </a>
        ) : null}
      </div>
    </>
  );
}

// One project as a wide scene: the name runs across, the devices grow into place as they scroll in.
function Scene({ id, k, dict, onOpen }: { id: FlagshipId; k: number; dict: Dict; onOpen: Open }) {
  const t = dict.work.items[id];
  const view = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const { scrollYProgress } = useScroll({ target: view, offset: ["start end", "start 55%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [70, 0]);
  return (
    <li id={`work-${id}`} className={`db-proj${k % 2 ? " is-flip" : ""}`}>
      <Rule />
      <header className="db-proj-head">
        <Split as="h3" text={t.name} className="db-proj-name" />
        <p className="db-proj-kick">{t.kicker}</p>
      </header>
      <div className="db-proj-view" ref={view}>
        <motion.div style={reduce ? undefined : { scale, y }}>
          <DeviceShowcase id={id} alt={t.name} labels={dict.ui.viewer} priority={k === 0} />
        </motion.div>
      </div>
      <Rise className="db-proj-text" delay={0.1}>
        <Facts id={id} dict={dict} onOpen={onOpen} />
      </Rise>
    </li>
  );
}

export function Work({ dict }: { dict: Dict }) {
  const [open, setOpen] = useState<{ id: string; from: DOMRect } | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const onOpen: Open = (id, el) => {
    opener.current = el;
    setOpen({ id, from: el.getBoundingClientRect() });
  };
  return (
    <section id="work" className="db-section" aria-labelledby="work-title">
      <SectionHead id="work" title={dict.work.title} intro={dict.work.intro} size="xl" />
      <ul className="db-projs">
        {flagship.map((id, k) => (
          <Scene key={id} id={id} k={k} dict={dict} onOpen={onOpen} />
        ))}
      </ul>
      {open ? (
        <ProjectDialog
          id={open.id}
          from={open.from}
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
