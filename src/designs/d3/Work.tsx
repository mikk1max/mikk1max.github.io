"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { demoData, flagship, projectById, type FlagshipId } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import { Arrow, Rise, Words, usePin } from "./fx";

type Labels = Dict["ui"]["viewer"];

// One desktop screen. A product with a dark mode gets a divider: light on the left, dark on the right.
function Compare({ id, alt, labels, priority }: { id: string; alt: string; labels: Labels; priority?: boolean }) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { once: true, margin: "0px 0px -30% 0px" });
  const [pos, setPos] = useState<number | null>(null);
  const touched = useRef(false);
  const drag = useRef(false);
  const split = pos ?? 100;
  const set = (v: number) => setPos(Math.min(100, Math.max(0, v)));

  useEffect(() => {
    if (!seen) return;
    const a = animate(100, 52, {
      duration: reduce ? 0 : 1.8,
      delay: reduce ? 0 : 0.3,
      ease: [0.65, 0, 0.25, 1],
      onUpdate: (v) => {
        if (!touched.current) setPos(v);
      },
    });
    return () => a.stop();
  }, [seen, reduce]);

  const fromPointer = (e: React.PointerEvent) => {
    const r = root.current?.getBoundingClientRect();
    if (r) set(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div
      ref={root}
      className="d3-cmp"
      style={{ ["--split" as string]: `${split}%` }}
      onPointerDown={(e) => {
        touched.current = true;
        drag.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => drag.current && fromPointer(e)}
      onPointerUp={() => (drag.current = false)}
      onPointerCancel={() => (drag.current = false)}
    >
      <Image src={shotSrc(id, "desktop", "light")} alt={alt} width={1440} height={900} sizes="(min-width: 820px) 86vw, 100vw" priority={priority} draggable={false} />
      <div className="d3-cmp-dark" aria-hidden="true">
        <Image src={shotSrc(id, "desktop", "dark")} alt="" width={1440} height={900} sizes="(min-width: 820px) 86vw, 100vw" draggable={false} />
      </div>
      <span className="d3-cmp-tag is-l" aria-hidden="true">
        {labels.light}
      </span>
      <span className="d3-cmp-tag is-r" aria-hidden="true">
        {labels.dark}
      </span>
      <div
        className="d3-cmp-handle"
        role="slider"
        tabIndex={0}
        aria-label={labels.compare}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        aria-valuetext={`${labels.light} ${Math.round(split)}%, ${labels.dark} ${Math.round(100 - split)}%`}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 20 : 5;
          const next =
            e.key === "ArrowLeft" || e.key === "ArrowDown"
              ? split - step
              : e.key === "ArrowRight" || e.key === "ArrowUp"
                ? split + step
                : e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? 100
                    : null;
          if (next === null) return;
          e.preventDefault();
          touched.current = true;
          set(next);
        }}
      >
        <span className="d3-cmp-knob" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  );
}

// The extra screens of a project as a strip of prints that drifts sideways while you scroll past.
function Strip({ id, name, dict }: { id: string; name: string; dict: Dict }) {
  const pin = usePin();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const dist = useMotionValue(0);
  const { scrollYProgress: p } = useScroll({ target: root, offset: ["start end", "end start"] });
  const x = useTransform(() => {
    const t = Math.min(1, Math.max(0, (p.get() - 0.12) / 0.76));
    return -dist.get() * t;
  });

  useEffect(() => {
    const el = track.current;
    const box = root.current;
    if (!el || !box) return;
    const ro = new ResizeObserver(() => dist.set(Math.max(0, el.scrollWidth - box.clientWidth)));
    ro.observe(el);
    ro.observe(box);
    return () => ro.disconnect();
  }, [dist]);

  const total = shots[id].screens;
  const list = Array.from({ length: total - 1 }, (_, i) => i + 2);
  const label = (n: number) => dict.ui.viewer.screens.replace("{n}", String(n)).replace("{total}", String(total));
  const demo = (demoData as readonly string[]).includes(id);
  return (
    <div ref={root} className="d3-strip">
      <p className="d3-strip-note">
        {demo ? dict.ui.demoNote : dict.ui.screenNote}
      </p>
      <motion.ul ref={track} className="d3-strip-track" style={pin ? { x } : undefined}>
        {list.map((n) => (
          <li key={n} className="d3-pair">
            <div className="d3-pair-d">
              <Image src={shotSrc(id, "desktop", "light", n)} alt={`${name}, ${label(n)}`} width={1440} height={900} sizes="(min-width: 820px) 40vw, 1px" loading="lazy" />
            </div>
            <div className="d3-pair-p">
              <Image src={shotSrc(id, "phone", "light", n)} alt="" width={720} height={1565} sizes="(min-width: 820px) 9vw, 45vw" loading="lazy" />
            </div>
            <p className="d3-pair-n" aria-hidden="true">
              {label(n)}
            </p>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

function Chapter({ id, k, dict }: { id: FlagshipId; k: number; dict: Dict }) {
  const t = dict.work.items[id];
  const p = projectById(id);
  const lab = dict.projects.labels;
  const pin = usePin();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: s } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const frameY = useTransform(s, [0, 0.5], ["9vh", "-3vh"]);
  const tabY = useTransform(s, [0.2, 0.75], ["10vh", "-6vh"]);
  const phY = useTransform(s, [0.2, 0.75], ["26vh", "-14vh"]);
  const hasDark = shots[id].themes.includes("dark");
  const tablet = shots[id].size.tablet;

  return (
    <article ref={ref} className="d3-ch" data-side={k % 2 ? "l" : "r"} aria-labelledby={`d3-ch-${id}`}>
      <header className="d3-ch-head">
        <p className="d3-ch-kick">{t.kicker}</p>
        <Words as="h3" id={`d3-ch-${id}`} className="d3-ch-title" text={t.name} step={0.08} />
      </header>

      <motion.div className="d3-ch-frame" style={pin ? { y: frameY } : undefined}>
        {hasDark ? (
          <Compare id={id} alt={t.name} labels={dict.ui.viewer} priority={k === 0} />
        ) : (
          <Image src={shotSrc(id, "desktop", "light")} alt={t.name} width={1440} height={900} sizes="(min-width: 820px) 86vw, 100vw" priority={k === 0} />
        )}
      </motion.div>

      <div className="d3-ch-detail">
        <Rise className="d3-ch-text">
          <p className="d3-ch-body">{t.body}</p>
          <dl className="d3-facts">
            <div>
              <dt>{lab.fields.type}</dt>
              <dd>{lab.types[p.type]}</dd>
            </div>
            <div>
              <dt>{lab.fields.role}</dt>
              <dd>{lab.roles[p.role]}</dd>
            </div>
            <div>
              <dt>{lab.fields.status}</dt>
              <dd className="d3-status" data-status={p.status}>
                {lab.status[p.status]}
              </dd>
            </div>
            <div className="is-wide">
              <dt>{lab.fields.stack}</dt>
              <dd>{p.stack.join(", ")}</dd>
            </div>
          </dl>
          {p.url ? (
            <a className="d3-btn" href={p.url} target="_blank" rel="noopener noreferrer">
              {dict.ui.visit}
              <Arrow dir="ne" />
              <span className="d3-sr"> ({t.name})</span>
            </a>
          ) : null}
        </Rise>
        <div className="d3-ch-devices" aria-hidden="true">
          {tablet ? (
            <motion.div className="d3-ch-tab" style={pin ? { y: tabY } : undefined}>
              <Image src={shotSrc(id, "tablet", "light")} alt="" width={tablet[0]} height={tablet[1]} sizes="(min-width: 820px) 26vw, 60vw" loading="lazy" />
            </motion.div>
          ) : null}
          <motion.div className="d3-ch-ph" style={pin ? { y: phY } : undefined}>
            <Image src={shotSrc(id, "phone", hasDark ? "dark" : "light")} alt="" width={720} height={1565} sizes="(min-width: 820px) 12vw, 34vw" loading="lazy" />
          </motion.div>
        </div>
      </div>

      {shots[id].screens > 1 ? <Strip id={id} name={t.name} dict={dict} /> : null}
    </article>
  );
}

export function Work({ dict }: { dict: Dict }) {
  return (
    <section id="d3-work" className="d3-work" aria-labelledby="d3-work-title">
      <header className="d3-head">
        <Words id="d3-work-title" className="d3-h2" text={dict.work.title} />
        <Rise as="p" className="d3-intro" delay={0.15}>
          {dict.work.intro}
        </Rise>
      </header>
      {flagship.map((id, k) => (
        <Chapter key={id} id={id} k={k} dict={dict} />
      ))}
    </section>
  );
}
