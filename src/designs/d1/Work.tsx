"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { demoData, flagship, projectById, type FlagshipId } from "@/content/site";
import { FileIcon, projectFile, projectName, useWs } from "./model";
import { FactsCode, StackCode } from "./facts";
import { Arrow, Head, Section } from "./ui";

// Selected work: one editor group, one file per flagship project.
export function Work() {
  const { dict, openProject } = useWs();
  const reduce = useReducedMotion();
  const [cur, setCur] = useState<FlagshipId>(flagship[0]);
  const t = dict.work.items[cur];
  const p = projectById(cur);
  const note = (demoData as readonly string[]).includes(cur) ? dict.ui.demoNote : dict.ui.screenNote;

  const move = (e: React.KeyboardEvent, k: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const to = e.key === "Home" ? 0 : e.key === "End" ? flagship.length - 1 : d ? (k + d + flagship.length) % flagship.length : -1;
    if (to < 0) return;
    e.preventDefault();
    setCur(flagship[to]);
    document.getElementById(`d1-wt-${flagship[to]}`)?.focus();
  };

  return (
    <Section id="work" className="d1-work">
      <Head id="work" title={dict.work.title} intro={dict.work.intro} />
      <div className="d1-group">
        <div className="d1-group-tabs" role="tablist" aria-label={dict.work.title}>
          {flagship.map((id, k) => {
            const on = id === cur;
            return (
              <button
                key={id}
                id={`d1-wt-${id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="d1-work-panel"
                tabIndex={on ? 0 : -1}
                className={`d1-gtab${on ? " is-on" : ""}`}
                onClick={() => setCur(id)}
                onKeyDown={(e) => move(e, k)}
              >
                <FileIcon ext="tsx" />
                <span className="d1-gtab-name">{projectName(dict, id)}</span>
                <span className="d1-gtab-file" aria-hidden="true">
                  {projectFile(id)}
                </span>
                {on ? <motion.i layoutId="d1-gtab-mark" className="d1-gtab-mark" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 42 }} /> : null}
              </button>
            );
          })}
        </div>
        <div id="d1-work-panel" role="tabpanel" aria-labelledby={`d1-wt-${cur}`} className="d1-group-body">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cur}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6, transition: { duration: 0.14 } }}
              transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="d1-work-stage">
                <DeviceShowcase id={cur} alt={t.name} labels={dict.ui.viewer} />
                <p className="d1-cap">{note}</p>
              </div>
              <div className="d1-work-info">
                <div className="d1-work-text">
                  <p className="d1-kicker">{t.kicker}</p>
                  <h3 className="d1-h3">{t.name}</h3>
                  <p className="d1-body">{t.body}</p>
                  <div className="d1-actions">
                    {p.url ? (
                      <a className="d1-btn" href={p.url} target="_blank" rel="noopener noreferrer">
                        {dict.ui.visit}
                        <Arrow />
                        <span className="d1-sr"> ({t.name})</span>
                      </a>
                    ) : null}
                    <button type="button" className="d1-btn is-ghost" onClick={() => openProject(cur)}>
                      {dict.ui.viewer.open}
                      <span className="d1-sr"> ({t.name})</span>
                    </button>
                  </div>
                </div>
                <div className="d1-work-code">
                  <FactsCode id={cur} />
                  <StackCode id={cur} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
