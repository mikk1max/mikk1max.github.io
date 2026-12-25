"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { projectById } from "@/content/site";
import { Browser, Layer, Phone, Stage } from "./Devices";
import { SectionHead, Tile, useD2 } from "./ui";

// The projects that show each role, in the order of `approach.roles` (same in every language).
// The last role is the in-house job: its work is not public, so the tile shows the job itself.
const visuals: { desk?: string; phones: string[] }[] = [
  { desk: "genichesk", phones: ["bilozerka"] },
  { desk: "repair", phones: ["yachtjet"] },
  { phones: ["hourflow", "frekwencjomat", "fitplan"] },
  { phones: [] },
];

export function Approach() {
  const { dict } = useD2();
  const reduce = useReducedMotion();
  const a = dict.approach;
  const [sel, setSel] = useState(0);
  const role = a.roles[sel];
  const vis = visuals[sel] ?? { phones: [] };
  const job = dict.experience.items[0];

  return (
    <section id="approach" className="d2-section" aria-labelledby="approach-title">
      <SectionHead id="approach" title={a.title} intro={a.intro} />
      <div className="d2-board">
        <Tile c={12} className="d2-roles">
          <div className="d2-seg d2-roles-seg" role="tablist" aria-label={a.title}>
            {a.roles.map((r, k) => (
              <button
                key={r.name}
                type="button"
                role="tab"
                id={`role-tab-${k}`}
                aria-selected={sel === k}
                aria-controls="role-panel"
                tabIndex={sel === k ? 0 : -1}
                onClick={() => setSel(k)}
                onKeyDown={(e) => {
                  const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const n = (sel + d + a.roles.length) % a.roles.length;
                  setSel(n);
                  document.getElementById(`role-tab-${n}`)?.focus();
                }}
              >
                {sel === k ? <motion.span layoutId="d2-role-pill" className="d2-seg-pill" transition={{ type: "spring", stiffness: 380, damping: 34 }} /> : null}
                <span className="d2-seg-label">{r.name}</span>
              </button>
            ))}
          </div>

          <div id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${sel}`} className="d2-role">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={sel}
                className="d2-role-text"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <p className="d2-role-lead">{role.text}</p>
                <p className="d2-role-proof">
                  <span>{a.proofLabel}</span> {role.proof}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="d2-role-visual">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={sel}
                  className={`d2-role-scene${vis.desk ? " has-desk" : ""}${vis.phones.length === 0 ? " is-job" : ""}`}
                  initial={reduce ? false : { opacity: 0, scale: 0.94, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: -20 }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                >
                  {vis.desk || vis.phones.length ? (
                    <Stage tilt={4}>
                      {vis.desk ? (
                        <Layer depth={0.4} className="d2-role-desk">
                          <Browser id={vis.desk} url={projectById(vis.desk).url} alt="" sizes="(max-width: 720px) 90vw, 36vw" />
                        </Layer>
                      ) : null}
                      {vis.phones.map((id, k) => (
                        <Layer key={id} depth={1 + k * 0.3} className={`d2-role-phone is-${k}`}>
                          <Phone id={id} alt="" />
                        </Layer>
                      ))}
                    </Stage>
                  ) : (
                    <div className="d2-role-job">
                      <p className="d2-role-job-org">{job.org}</p>
                      <p className="d2-role-job-role">{job.role}</p>
                      <p className="d2-role-job-when">
                        {job.when} · {job.where}
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Tile>
      </div>
    </section>
  );
}
