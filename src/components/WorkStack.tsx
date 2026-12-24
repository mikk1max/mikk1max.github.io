"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import type { Dict } from "@/content/en";
import { featured, projects } from "@/content/site";
import { Reveal } from "./Reveal";

type Item = (typeof featured)[number];

function Card({
  item,
  index,
  total,
  progress,
  dict,
}: {
  item: Item;
  index: number;
  total: number;
  progress: MotionValue<number>;
  dict: Dict;
}) {
  const reduce = useReducedMotion();
  const copy = dict.work.items[item.id];
  const project = projects.find((p) => p.id === item.id)!;
  const start = index / total;
  const end = (index + 1) / total;
  const last = index === total - 1;
  const scale = useTransform(progress, [start, end], [1, last || reduce ? 1 : 0.93]);
  const shade = useTransform(progress, [start, end], [0, last || reduce ? 0 : 0.4]);
  const note = item.id === "frekwencjomat" || item.id === "hourflow" ? dict.ui.loginNote : dict.ui.screenNote;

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
      <figure className="card-shot">
        <Image
          src={item.image}
          alt={`${copy.name}: ${note.toLowerCase()}`}
          width={1440}
          height={900}
          sizes="(max-width: 900px) 100vw, 60vw"
        />
        {item.phone && (
          <Image
            className="card-phone"
            src={item.phone}
            alt=""
            width={430}
            height={932}
            sizes="(max-width: 900px) 28vw, 14vw"
          />
        )}
        <figcaption>{note}</figcaption>
      </figure>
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
        {featured.map((item, i) => (
          <Card key={item.id} item={item} index={i} total={featured.length} progress={scrollYProgress} dict={dict} />
        ))}
      </div>
    </section>
  );
}
