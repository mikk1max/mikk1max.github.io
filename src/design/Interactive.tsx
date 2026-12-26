"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import en from "@/content/en";
import { projectsUsing, stack, type Lang } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import { extra } from "./copy";
import { ProjectDialog } from "./ProjectDialog";
import { EASE, Rise, Rule, SectionHead } from "./primitives";
import { useReduce } from "./hooks";

/* ------------------------------------------------------------------ approach: four roles */

// A small diagram per role, drawn with the same two colours as the page: who is in the picture.
function RoleGlyph({ kind }: { kind: number }) {
  const sat = [0, 1, 2, 3, 4, 5];
  return (
    <svg className="db-glyph" viewBox="0 0 220 130" role="img" aria-hidden="true">
      {kind === 0 ? (
        <g transform="translate(110 65)">
          <circle className="db-g-ring" r="16" />
          <circle className="db-g-ring is-2" r="16" />
          <circle className="db-g-core" r="16" />
        </g>
      ) : null}
      {kind === 1 ? (
        <g transform="translate(110 65)">
          <g className="db-g-orbit">
            {sat.map((i) => {
              const a = (i / sat.length) * Math.PI * 2;
              const x = Math.cos(a) * 50;
              const y = Math.sin(a) * 50;
              return (
                <g key={i}>
                  <line x1="0" y1="0" x2={x} y2={y} className="db-g-line" />
                  <circle cx={x} cy={y} r="7" className="db-g-dot" />
                </g>
              );
            })}
          </g>
          <circle className="db-g-core" r="16" />
        </g>
      ) : null}
      {kind === 2 ? (
        <g transform="translate(110 65)">
          <circle r="44" className="db-g-path" />
          <g className="db-g-orbit is-slow">
            {[0, 1, 2].map((i) => {
              const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
              return <circle key={i} cx={Math.cos(a) * 44} cy={Math.sin(a) * 44} r={i === 0 ? 11 : 7} className={i === 0 ? "db-g-core" : "db-g-dot"} />;
            })}
          </g>
        </g>
      ) : null}
      {kind === 3 ? (
        <g transform="translate(20 65)">
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={i * 45} cy="0" r={i === 2 ? 15 : 9} className={i === 2 ? "db-g-core" : "db-g-dot db-g-wave"} style={{ animationDelay: `${i * 0.18}s` }} />
          ))}
        </g>
      ) : null}
    </svg>
  );
}

export function Approach({ dict }: { dict: Dict }) {
  const roles = dict.approach.roles;
  const reduce = useReduce();
  const [i, setI] = useState(0);
  const r = roles[i];
  const move = (e: React.KeyboardEvent, k: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (k + d + roles.length) % roles.length;
    setI(n);
    (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
  };
  return (
    <section id="approach" className="db-section" aria-labelledby="approach-title">
      <SectionHead id="approach" title={dict.approach.title} intro={dict.approach.intro} />
      <div className="db-appr">
        <div className="db-appr-tabs" role="tablist" aria-orientation="vertical" aria-label={dict.approach.title}>
          {roles.map((x, k) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              id={`role-tab-${k}`}
              aria-selected={k === i}
              aria-controls="role-panel"
              tabIndex={k === i ? 0 : -1}
              className="db-appr-tab"
              onClick={() => setI(k)}
              onKeyDown={(e) => move(e, k)}
            >
              {k === i ? <motion.i layoutId="appr-bar" className="db-appr-mark" transition={{ type: "spring", stiffness: 380, damping: 34 }} /> : null}
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <div className="db-appr-panel" role="tabpanel" id="role-panel" aria-labelledby={`role-tab-${i}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <RoleGlyph kind={i} />
              <p className="db-appr-text">{r.text}</p>
              <p className="db-appr-proof">{dict.approach.proofLabel}</p>
              <ul className="db-chips" aria-label={dict.approach.proofLabel}>
                {r.proof.split(", ").map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ services: each one next to real work of that kind */

type Dev = { id: string; device: "desktop" | "phone"; theme: "light" | "dark" };
// Which flagship projects illustrate each service, in the order of dict.services.items.
const SERVICE_WORK: Dev[][] = [
  [
    { id: "hourflow", device: "phone", theme: "dark" },
    { id: "frekwencjomat", device: "phone", theme: "light" },
  ],
  [{ id: "genichesk", device: "desktop", theme: "light" }],
  [
    { id: "fitplan", device: "desktop", theme: "light" },
    { id: "fitplan", device: "phone", theme: "dark" },
  ],
  [],
];

function Mini({ d }: { d: Dev }) {
  const src = shotSrc(d.id, d.device, d.theme);
  return d.device === "desktop" ? (
    <div className="db-lap">
      <div className="db-lap-screen">
        <Image src={src} alt="" fill sizes="(min-width: 900px) 26vw, 80vw" loading="lazy" />
      </div>
      <div className="db-lap-base" />
    </div>
  ) : (
    <div className="db-phone">
      <div className="db-phone-screen">
        <Image src={src} alt="" fill sizes="(min-width: 900px) 10vw, 30vw" loading="lazy" />
      </div>
    </div>
  );
}

export function Services({ dict }: { dict: Dict }) {
  const names = dict.work.items as Record<string, { name: string }>;
  return (
    <section id="services" className="db-section db-band is-tint" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} />
      <ul className="db-svcs">
        {dict.services.items.map((s, k) => {
          const work = SERVICE_WORK[k] ?? [];
          const ids = [...new Set(work.map((w) => w.id))];
          return (
            <li key={s.name} className={`db-svc${work.length ? "" : " is-text"}`}>
              <Rule />
              <h3 className="db-h3 db-svc-name">{s.name}</h3>
              <div className="db-svc-text">
                <p>{s.text}</p>
                <ul className="db-chips">
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              {work.length ? (
                <figure className={`db-svc-fig is-${work.map((w) => w.device).join("-")}`}>
                  <div className="db-svc-devs">
                    {work.map((w, i) => (
                      <div key={i} className={`db-svc-dev is-${w.device}`}>
                        <Mini d={w} />
                      </div>
                    ))}
                  </div>
                  <figcaption>
                    {ids.map((id, i) => (
                      <span key={id}>
                        {i ? ", " : ""}
                        <a href={`#work-${id}`}>{names[id].name}</a>
                      </span>
                    ))}
                  </figcaption>
                </figure>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ experience: the periods on one time axis, then the details */

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
type Span = { from: number; to: number | null }; // months since year 0; null = still running

// The periods are read from the English dictionary ("Dec 2025 to now", "Feb to Oct 2025"): the
// items are in the same order in every language. Anything that does not parse hides the chart.
function parsePeriod(s: string): Span | null {
  const m = s.trim().toLowerCase().match(/^([a-z]{3})[a-z]*(?: (\d{4}))? to (?:(now)|([a-z]{3})[a-z]* (\d{4}))$/);
  if (!m) return null;
  const a = MONTHS.indexOf(m[1]);
  const endYear = m[5] ? +m[5] : null;
  const startYear = m[2] ? +m[2] : endYear;
  if (a < 0 || startYear === null) return null;
  const from = startYear * 12 + a;
  if (m[3]) return { from, to: null };
  const b = MONTHS.indexOf(m[4]);
  if (b < 0 || endYear === null) return null;
  return { from, to: endYear * 12 + b + 1 };
}

const periods = en.experience.items.map((x) => parsePeriod(x.when));

function Axis({ dict, lang }: { dict: Dict; lang: Lang }) {
  const reduce = useReduce();
  const [now, setNow] = useState<number | null>(null);
  // The end of the axis is today, known only in the browser; the box keeps its height until then.
  useEffect(() => {
    const d = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(d.getFullYear() * 12 + d.getMonth() + 1);
  }, []);
  if (periods.some((p) => !p)) return null;
  const spans = periods as Span[];
  const start = Math.floor(Math.min(...spans.map((s) => s.from)) / 12) * 12;
  const items = dict.experience.items.map((x, k) => ({ x, s: spans[k] })).reverse();
  if (now === null) return <div className="db-axis" aria-hidden="true" style={{ ["--rows" as string]: items.length }} />;
  const end = Math.max(now, ...spans.map((s) => s.to ?? 0));
  const pct = (m: number) => ((m - start) / (end - start)) * 100;
  const years: number[] = [];
  for (let y = start / 12; y * 12 < end; y++) years.push(y);
  return (
    <div className="db-axis" aria-hidden="true" style={{ ["--rows" as string]: items.length }}>
      <div className="db-axis-grid">
        {years.map((y) => (
          <span key={y} className="db-axis-year" style={{ left: `${pct(y * 12)}%` }}>
            {y}
          </span>
        ))}
        {Array.from({ length: end - start }, (_, m) => (m % 12 ? <i key={m} className="db-axis-tick" style={{ left: `${pct(start + m)}%` }} /> : null))}
        <span className="db-axis-now" style={{ left: `${pct(end)}%` }}>
          <b>{extra[lang].now}</b>
        </span>
      </div>
      <ol className="db-axis-rows">
        {items.map(({ x, s }, k) => (
          <li key={x.role + x.when} style={{ ["--l" as string]: `${pct(s.from)}%`, ["--w" as string]: `${pct(s.to ?? end) - pct(s.from)}%` }}>
            <span className="db-axis-label">{x.org}</span>
            <motion.span
              className={`db-axis-bar${s.to === null ? " is-open" : ""}`}
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.2 + k * 0.18 }}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Experience({ dict, lang }: { dict: Dict; lang: Lang }) {
  return (
    <section id="experience" className="db-section" aria-labelledby="experience-title">
      <SectionHead id="experience" title={dict.experience.title} />
      <Axis dict={dict} lang={lang} />
      <ol className="db-exp">
        {dict.experience.items.map((x, k) => (
          <Rise as="li" key={x.role + x.when} className="db-exp-item" delay={k * 0.08}>
            <p className="db-exp-when">
              <span>{x.when}</span>
              <span>{x.where}</span>
            </p>
            <h3 className="db-exp-role">
              {x.role}
              <span className="db-exp-org">{x.org}</span>
            </h3>
            <p className="db-exp-text">{x.text}</p>
          </Rise>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ tools: a map sized by use; every tool leads to its projects */

const allTools = Object.values(stack).flat() as string[];
const busiest = allTools.reduce((a, b) => (projectsUsing(b).length > projectsUsing(a).length ? b : a), allTools[0]);
const tier = (n: number) => (n >= 10 ? "xl" : n >= 5 ? "l" : n >= 2 ? "m" : "s");

export function Tools({ dict }: { dict: Dict }) {
  const [sel, setSel] = useState<string>(busiest);
  const [open, setOpen] = useState<{ id: string; from: DOMRect } | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const out = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const used = projectsUsing(sel);
  const withShots = used.filter((p) => p.id in shots);
  const rest = used.filter((p) => !(p.id in shots));
  const names = dict.projects.items as Record<string, { name: string }>;

  const pick = (t: string) => {
    setSel(t);
    // On one column the result sits above the map: bring it back into view.
    const r = out.current?.getBoundingClientRect();
    if (r && r.bottom < 0 && window.matchMedia("(max-width: 899px)").matches) out.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <section id="tools" className="db-section" aria-labelledby="tools-title">
      <SectionHead id="tools" title={dict.stack.title} intro={dict.stack.hint} />
      <div className="db-tools">
        <div className="db-tools-map">
          {(Object.keys(stack) as (keyof typeof stack)[]).map((g) => (
            <div key={g} className="db-tools-group">
              <h3 className="db-tools-label">{dict.stack.groups[g]}</h3>
              <ul className="db-tools-list">
                {stack[g].map((t) => {
                  const n = projectsUsing(t).length;
                  return (
                    <li key={t}>
                      {n ? (
                        <button type="button" className={`db-tool t-${tier(n)}`} aria-pressed={sel === t} onClick={() => pick(t)}>
                          {t}
                          <sup>{n}</sup>
                        </button>
                      ) : (
                        <span className="db-tool t-s is-plain">{t}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <p className="db-tools-hint">{dict.stack.pick}</p>
        </div>

        <div className="db-tools-out" ref={out} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={sel} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ duration: 0.35, ease: EASE }}>
              <p className="db-tools-sel">
                <strong>{sel}</strong>
                <span>{dict.stack.usedIn.trim()}</span>
              </p>
              {withShots.length ? (
                <ul className="db-tiles">
                  {withShots.map((p, k) => (
                    <motion.li key={p.id} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE, delay: Math.min(k * 0.04, 0.4) }}>
                      <button
                        type="button"
                        className="db-tile"
                        onClick={(e) => {
                          opener.current = e.currentTarget;
                          setOpen({ id: p.id, from: e.currentTarget.getBoundingClientRect() });
                        }}
                      >
                        <span className="db-tile-img">
                          <Image src={shotSrc(p.id, "desktop", "light")} alt="" fill sizes="(min-width: 900px) 12vw, 45vw" loading="lazy" />
                        </span>
                        <span className="db-tile-name">{names[p.id].name}</span>
                        <span className="db-tile-year">{p.year}</span>
                        <span className="db-sr"> ({dict.ui.viewer.open})</span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              ) : null}
              {rest.length ? (
                <ul className="db-tools-rest">
                  {rest.map((p) => (
                    <li key={p.id}>
                      {names[p.id].name} <span>{p.year}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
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

/* ------------------------------------------------------------------ what people say: one voice at a time, on the accent band */

const TURN = 11; // seconds per recommendation

export function Proof({ dict }: { dict: Dict }) {
  const items = dict.proof.items;
  const reduce = useReduce();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const p = items[i];
  const next = () => setI((x) => (x + 1) % items.length);

  // With reduced motion nothing advances on its own.
  const paused = held || !!reduce;

  return (
    <section id="proof" className="db-section db-band is-accent" aria-labelledby="proof-title">
      <SectionHead id="proof" title={dict.proof.title} />
      <div className="db-say" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        <div className="db-say-stage" role="tabpanel" id="say-panel" aria-labelledby={`say-tab-${i}`}>
          <svg className="db-say-mark" viewBox="0 0 64 48" width="64" height="48" aria-hidden="true">
            <path d="M0 48V28C0 12 9 2 26 0v10C17 12 14 18 14 26h12v22zM36 48V28C36 12 45 2 62 0v10C53 12 50 18 50 26h12v22z" />
          </svg>
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote key={i} className="db-say-quote" exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}>
              {p.quote.split(" ").map((w, k) => (
                <motion.span key={k} initial={reduce ? false : { opacity: 0, y: "0.4em" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: Math.min(k * 0.016, 0.7) }}>
                  {w}{" "}
                </motion.span>
              ))}
            </motion.blockquote>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={i} className="db-say-text" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ duration: 0.5, ease: EASE, delay: 0.35 }}>
              {p.text}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="db-say-people" role="tablist" aria-orientation="horizontal" aria-label={dict.proof.title}>
          {items.map((x, k) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              aria-selected={k === i}
              aria-controls="say-panel"
              id={`say-tab-${k}`}
              tabIndex={k === i ? 0 : -1}
              className="db-say-person"
              onClick={() => setI(k)}
              onKeyDown={(e) => {
                const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const n = (k + d + items.length) % items.length;
                setI(n);
                (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
              }}
            >
              <span className="db-say-initials" aria-hidden="true">
                {x.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span className="db-say-meta">
                <strong>{x.name}</strong>
                <span>{x.role}</span>
                <em>{x.relation}</em>
              </span>
              <span className="db-say-bar" aria-hidden="true">
                {k === i ? <i key={i} className={paused ? "is-held" : ""} style={{ animationDuration: `${TURN}s` }} onAnimationEnd={next} /> : null}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
