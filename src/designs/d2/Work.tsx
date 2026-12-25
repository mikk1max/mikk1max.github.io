"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { projectById, type FlagshipId } from "@/content/site";
import { shots, type Theme } from "@/content/shots";
import { Browser, Compare, Layer, Phone, Stage, Tablet } from "./Devices";
import { Icon, SectionHead, Sr, Status, Tile, useD2 } from "./ui";

// How each flagship is composed on the board: its span and the devices on its stage.
type Comp = { id: FlagshipId; c: number; t: number; layout: "split" | "wide" | "tall" | "duo" | "desk" };
const board: Comp[] = [
  { id: "frekwencjomat", c: 7, t: 6, layout: "split" },
  { id: "hourflow", c: 5, t: 3, layout: "tall" },
  { id: "genichesk", c: 12, t: 6, layout: "wide" },
  { id: "fitplan", c: 5, t: 3, layout: "duo" },
  { id: "vitadent", c: 7, t: 6, layout: "desk" },
];

function Scene({ comp, theme, alt }: { comp: Comp; theme: Theme; alt: string }) {
  const { id, layout } = comp;
  const p = projectById(id);
  const a = theme === "light" ? alt : "";
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const sink = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-16, 16]);
  const pieces: Record<Comp["layout"], ReactNode> = {
    split: (
      <>
        <motion.div className="d2-sc-desk" style={{ y: sink }}>
          <Layer depth={0.4}>
            <Browser id={id} url={p.url} theme={theme} alt={a} sizes="(max-width: 720px) 110vw, 45vw" />
          </Layer>
        </motion.div>
        <motion.div className="d2-sc-phone" style={{ y: lift }}>
          <Layer depth={1.2}>
            <Phone id={id} theme={theme} screen={2} />
          </Layer>
        </motion.div>
      </>
    ),
    tall: (
      <>
        <motion.div className="d2-sc-phone is-a" style={{ y: sink }}>
          <Layer depth={0.6}>
            <Phone id={id} theme={theme} alt={a} />
          </Layer>
        </motion.div>
        <motion.div className="d2-sc-phone is-b" style={{ y: lift }}>
          <Layer depth={1.3}>
            <Phone id={id} theme={theme} screen={3} />
          </Layer>
        </motion.div>
      </>
    ),
    wide: (
      <>
        <motion.div className="d2-sc-desk" style={{ y: sink }}>
          <Layer depth={0.35}>
            <Browser id={id} url={p.url} theme={theme} alt={a} sizes="(max-width: 720px) 110vw, 55vw" />
          </Layer>
        </motion.div>
        <motion.div className="d2-sc-tablet">
          <Layer depth={0.8}>
            <Tablet id={id} theme={theme} screen={2} />
          </Layer>
        </motion.div>
        <motion.div className="d2-sc-phone" style={{ y: lift }}>
          <Layer depth={1.3}>
            <Phone id={id} theme={theme} screen={3} />
          </Layer>
        </motion.div>
      </>
    ),
    duo: (
      <>
        <motion.div className="d2-sc-tablet" style={{ y: sink }}>
          <Layer depth={0.5}>
            <Tablet id={id} theme={theme} alt={a} />
          </Layer>
        </motion.div>
        <motion.div className="d2-sc-phone" style={{ y: lift }}>
          <Layer depth={1.25}>
            <Phone id={id} theme={theme} screen={2} />
          </Layer>
        </motion.div>
      </>
    ),
    desk: (
      <>
        <motion.div className="d2-sc-desk" style={{ y: sink }}>
          <Layer depth={0.4}>
            <Browser id={id} url={p.url} theme={theme} alt={a} sizes="(max-width: 720px) 110vw, 45vw" />
          </Layer>
        </motion.div>
        <motion.div className="d2-sc-phone" style={{ y: lift }}>
          <Layer depth={1.2}>
            <Phone id={id} theme={theme} />
          </Layer>
        </motion.div>
      </>
    ),
  };
  return (
    <div ref={ref} className={`d2-scene is-${layout}`}>
      {pieces[layout]}
    </div>
  );
}

function WorkTile({ comp, k, onOpen }: { comp: Comp; k: number; onOpen: (id: string) => void }) {
  const { dict } = useD2();
  const { id } = comp;
  const t = dict.work.items[id];
  const p = projectById(id);
  const lab = dict.projects.labels;
  const hasDark = shots[id].themes.includes("dark");
  return (
    <Tile as="article" c={comp.c} t={comp.t} i={k % 2} className={`d2-work is-${comp.layout}`} labelledBy={`w-${id}`}>
      <div className="d2-work-text">
        <div className="d2-work-top">
          <h3 id={`w-${id}`} className="d2-h3">
            {t.name}
          </h3>
          <p className="d2-work-kick">{t.kicker}</p>
        </div>
        <p className="d2-work-body">{t.body}</p>
        <p className="d2-work-meta">
          <Status status={p.status} label={lab.status[p.status]} />
          <span>
            {lab.types[p.type]} · {lab.roles[p.role]}
          </span>
        </p>
        <p className="d2-work-stack">{p.stack.join(", ")}</p>
        <div className="d2-work-actions">
          {p.url ? (
            <a className="d2-btn is-small is-ink" href={p.url} target="_blank" rel="noopener noreferrer">
              {dict.ui.visit}
              <Icon name="out" size={16} />
              <Sr> ({t.name})</Sr>
            </a>
          ) : null}
          <button type="button" className="d2-btn is-small is-quiet" onClick={() => onOpen(id)}>
            <Icon name="screens" size={17} />
            {dict.ui.viewer.open}
            <Sr> ({t.name})</Sr>
          </button>
        </div>
      </div>
      <div className="d2-work-panel">
        <Stage tilt={3.5}>
          <Compare on={hasDark} labels={dict.ui.viewer} render={(theme) => <Scene comp={comp} theme={theme} alt={t.name} />} />
        </Stage>
      </div>
    </Tile>
  );
}

export function Work({ onOpen }: { onOpen: (id: string) => void }) {
  const { dict } = useD2();
  return (
    <section id="work" className="d2-section" aria-labelledby="work-title">
      <SectionHead id="work" title={dict.work.title} intro={dict.work.intro} />
      <div className="d2-board">
        {board.map((comp, k) => (
          <WorkTile key={comp.id} comp={comp} k={k} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
