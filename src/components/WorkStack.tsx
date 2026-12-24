"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import type { Dict } from "@/content/en";
import { demoData, flagship, projectById, type FlagshipId } from "@/content/site";
import { Reveal } from "./Reveal";
import { Viewer } from "./Viewer";

function Card({
  id,
  index,
  total,
  progress,
  dict,
}: {
  id: FlagshipId;
  index: number;
  total: number;
  progress: MotionValue<number>;
  dict: Dict;
}) {
  const reduce = useReducedMotion();
  const copy = dict.work.items[id];
  const project = projectById(id);
  const start = index / total;
  const end = (index + 1) / total;
  const last = index === total - 1;
  const scale = useTransform(progress, [start, end], [1, last || reduce ? 1 : 0.93]);
  const shade = useTransform(progress, [start, end], [0, last || reduce ? 0 : 0.4]);
  const note = (demoData as readonly string[]).includes(id) ? dict.ui.demoNote : dict.ui.screenNote;

  return (
    <motion.article className="card" style={{ scale, ["--i" as string]: index }}>
      <div className="card-text">
        <p className="card-kicker">{copy.kicker}</p>
        <h3 className="card-title">{copy.name}</h3>
        <p className="card-body">{copy.body}</p>
        <p className="card-meta">
          <span>{copy.role}</span>
          <span>{project.stack.join(", ")}</span>
        </p>
        {project.url && (
          <a className="btn btn-light" href={project.url} target="_blank" rel="noopener noreferrer">
            {dict.ui.visit}
            <span className="sr-only"> ({copy.name})</span>
          </a>
        )}
      </div>
      <div className="card-shot">
        <Viewer id={id} alt={`${copy.name}: ${note.toLowerCase()}`} note={note} labels={dict.ui.viewer} />
      </div>
      <motion.span className="card-shade" style={{ opacity: shade }} aria-hidden="true" />
    </motion.article>
  );
}

export function WorkStack({ dict }: { dict: Dict }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="work" className="section tone-dark work" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal as="h2" className="section-title" >
          <span id="work-title">{dict.work.title}</span>
        </Reveal>
        <Reveal as="p" className="section-intro" delay={0.1}>
          {dict.work.intro}
        </Reveal>
      </div>
      <div className="stack" ref={ref}>
        {flagship.map((id, i) => (
          <Card key={id} id={id} index={i} total={flagship.length} progress={scrollYProgress} dict={dict} />
        ))}
      </div>
    </section>
  );
}
