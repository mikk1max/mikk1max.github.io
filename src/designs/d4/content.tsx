"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { Dict } from "@/content/en";
import { credentials } from "@/content/credentials";
import { packages } from "@/content/packages";
import { flagship, heroShots, projectById, projectKinds, projects, projectsUsing, site, stack, type ProjectKind } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import { Pin, useBoard } from "./board";
import type { D4Strings } from "./strings";

type P = { dict: Dict; s: D4Strings };

/* ------------------------------------------------------------------ zone frame */

function Zone({ id, n, title, intro, children }: { id: string; n?: string; title: string; intro?: string; children: ReactNode }) {
  const { board } = useBoard();
  return (
    <section id={`d4-${id}`} data-zone={id} className={`d4-zone z-${id}`} aria-labelledby={`${id}-title`}>
      <header className="d4-zone-head">
        {board && n ? (
          <span className="d4-zone-key" aria-hidden="true">
            {n}
          </span>
        ) : null}
        <h2 id={`${id}-title`} className="d4-h2">
          {title}
        </h2>
        {intro ? <p className="d4-zone-intro">{intro}</p> : null}
      </header>
      <div className="d4-zone-body">{children}</div>
    </section>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
    <path d="M7 13l6-6M8 6h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Clip = () => (
  <svg className="d4-clip-icon" viewBox="0 0 24 48" width="16" height="32" aria-hidden="true">
    <path d="M17 14v20a5 5 0 0 1-10 0V9a3.5 3.5 0 0 1 7 0v23a1.6 1.6 0 0 1-3.2 0V14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* ------------------------------------------------------------------ intro */

export function Intro({ dict, s }: P) {
  const { board, flyToZone } = useBoard();
  const role = dict.meta.title.split(" | ")[1] ?? "";
  const alts = [dict.hero.alt.a, dict.hero.alt.b, dict.hero.alt.c];
  return (
    <section id="d4-intro" data-zone="intro" className="d4-zone z-intro" aria-labelledby="intro-title">
      <div className="d4-intro">
        <Pin id="poster" className="d4-poster" labelledBy="intro-title" tilt={-0.4}>
          <p className="d4-byline">
            <span className="d4-byline-name">{site.name}</span>
            <span>{role}</span>
          </p>
          <h1 id="intro-title" className="d4-h1">
            {dict.hero.title}
          </h1>
          <p className="d4-lede">{dict.hero.context}</p>
          <div className="d4-ctas">
            <a className="d4-btn is-primary" href={`mailto:${site.email}`}>
              {dict.hero.primary}
            </a>
            <a
              className="d4-btn is-quiet"
              href="#d4-work"
              onClick={(e) => {
                if (!board) return;
                e.preventDefault();
                flyToZone("work");
              }}
            >
              {dict.hero.secondary}
            </a>
          </div>
        </Pin>
        <Pin id="status" className="d4-sticky is-status" label={dict.hero.status} tilt={2.2}>
          <p>{dict.hero.status}</p>
        </Pin>
        <div className="d4-intro-prints">
          <Pin id="hero-main" className="d4-print is-hero" label={dict.hero.alt.main} tilt={1.1}>
            <span className="d4-pinhead" aria-hidden="true" />
            <span className="d4-print-img">
              <Image src={shotSrc(heroShots.main, "desktop", "light")} alt={dict.hero.alt.main} width={1440} height={900} sizes="(max-width: 900px) 92vw, 720px" priority />
            </span>
          </Pin>
          <div className="d4-intro-phones">
            {heroShots.phones.map((id, i) => (
              <Pin key={id} id={`hero-${id}`} className="d4-cut" label={alts[i]} tilt={[-3, 2, -1.2][i]}>
                <Image src={shotSrc(id, "phone", "light")} alt={alts[i]} width={720} height={1565} sizes="(max-width: 900px) 30vw, 170px" loading="lazy" />
              </Pin>
            ))}
          </div>
        </div>
        {board ? (
          <Pin id="hint" className="d4-memo" label={s.hint} tilt={-1.4}>
            <p>{s.hint}</p>
          </Pin>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ selected work */

export function Work({ dict, s, n }: P & { n?: string }) {
  const { openProject } = useBoard();
  const lab = dict.projects.labels;
  return (
    <Zone id="work" n={n} title={dict.work.title} intro={dict.work.intro}>
      <ul className="d4-work-list">
        {flagship.map((id, k) => {
          const t = dict.work.items[id];
          const p = projectById(id);
          const sh = shots[id];
          return (
            <Pin as="li" key={id} id={`work-${id}`} className={`d4-work is-${k % 2 ? "b" : "a"}`} labelledBy={`w-${id}`}>
              <div className="d4-work-visual">
                <div className="d4-print">
                  <span className="d4-pinhead" aria-hidden="true" />
                  <span className="d4-print-img">
                    <Image src={shotSrc(id, "desktop", "light")} alt={`${t.name}: ${dict.ui.screenNote.toLowerCase()}`} width={1440} height={900} sizes="(max-width: 900px) 92vw, 620px" loading="lazy" />
                  </span>
                </div>
                {sh.size.phone ? (
                  <div className="d4-cut is-small">
                    <Image src={shotSrc(id, "phone", sh.themes.includes("dark") ? "dark" : "light", 2)} alt="" width={720} height={1565} sizes="140px" loading="lazy" />
                  </div>
                ) : null}
              </div>
              <div className="d4-work-text">
                <p className="d4-kicker">{t.kicker}</p>
                <h3 id={`w-${id}`} className="d4-h3">
                  {t.name}
                </h3>
                <p className="d4-body">{t.body}</p>
                <p className="d4-meta">
                  {lab.types[p.type]} · {lab.roles[p.role]} ·{" "}
                  <span className="d4-status" data-status={p.status}>
                    {lab.status[p.status]}
                  </span>
                </p>
                <div className="d4-actions">
                  <button type="button" className="d4-btn" onClick={(e) => openProject(id, e.currentTarget)}>
                    {s.open}
                    <span className="d4-sr"> ({t.name})</span>
                  </button>
                  {p.url ? (
                    <a className="d4-link" href={p.url} target="_blank" rel="noopener noreferrer">
                      {dict.ui.visit}
                      <span className="d4-sr"> ({t.name})</span>
                      <Arrow />
                    </a>
                  ) : null}
                </div>
              </div>
            </Pin>
          );
        })}
      </ul>
    </Zone>
  );
}

/* ------------------------------------------------------------------ how I work */

export function Approach({ dict, n }: P & { n?: string }) {
  const a = dict.approach;
  return (
    <Zone id="approach" n={n} title={a.title} intro={a.intro}>
      <ul className="d4-notes">
        {a.roles.map((r, i) => (
          <Pin as="li" key={r.name} id={`role-${i}`} className={`d4-sticky is-${i}`} labelledBy={`role-${i}-t`}>
            <h3 id={`role-${i}-t`} className="d4-h3">
              {r.name}
            </h3>
            <p>{r.text}</p>
            <p className="d4-proof">
              <span>{a.proofLabel}:</span> {r.proof}
            </p>
          </Pin>
        ))}
      </ul>
    </Zone>
  );
}

/* ------------------------------------------------------------------ services */

export function Services({ dict, n }: P & { n?: string }) {
  return (
    <Zone id="services" n={n} title={dict.services.title}>
      <ul className="d4-cards">
        {dict.services.items.map((x, i) => (
          <Pin as="li" key={x.name} id={`svc-${i}`} className="d4-card" labelledBy={`svc-${i}-t`}>
            <h3 id={`svc-${i}-t`} className="d4-h3">
              {x.name}
            </h3>
            <div className="d4-card-lines">
              <p>{x.text}</p>
              <p className="d4-typed">{x.tags.join(" / ")}</p>
            </div>
          </Pin>
        ))}
      </ul>
    </Zone>
  );
}

/* ------------------------------------------------------------------ experience */

export function Experience({ dict, n }: P & { n?: string }) {
  return (
    <Zone id="experience" n={n} title={dict.experience.title}>
      <ol className="d4-sheets">
        {dict.experience.items.map((x, i) => (
          <Pin as="li" key={x.org + x.when} id={`exp-${i}`} className="d4-sheet-slip" labelledBy={`exp-${i}-t`}>
            <span className="d4-pinhead" aria-hidden="true" />
            <p className="d4-meta">
              {x.when} · {x.where}
            </p>
            <h3 id={`exp-${i}-t`} className="d4-h3">
              {x.role}
            </h3>
            <p className="d4-org">{x.org}</p>
            <p>{x.text}</p>
          </Pin>
        ))}
      </ol>
    </Zone>
  );
}

/* ------------------------------------------------------------------ tools, with strings to projects */

export function Tools({ dict, s, n }: P & { n?: string }) {
  const [sel, setSel] = useState<string | null>(null);
  const [hot, setHot] = useState<string | null>(null);
  const active = hot ?? sel;
  const used = active ? projectsUsing(active).map((p) => p.id) : [];
  const names = dict.projects.items as Record<string, { name: string }>;
  const wrap = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<{ d: string; id: string; x: number; y: number }[]>([]);
  const { reduce } = useBoard();

  useLayoutEffect(() => {
    const w = wrap.current;
    if (!w || !active) {
      setPaths([]);
      return;
    }
    if (w.offsetWidth < 820) {
      setPaths([]);
      return;
    }
    const wr = w.getBoundingClientRect();
    const k = wr.width / w.offsetWidth || 1;
    const btn = w.querySelector<HTMLElement>(`[data-tool="${CSS.escape(active)}"]`);
    if (!btn) return;
    const b = btn.getBoundingClientRect();
    const next: { d: string; id: string; x: number; y: number }[] = [];
    for (const id of projectsUsing(active).map((p) => p.id)) {
      const el = w.querySelector<HTMLElement>(`[data-proj="${id}"]`);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const toRight = r.left > b.right;
      const x1 = ((toRight ? b.right : b.left) - wr.left) / k;
      const y1 = (b.top + b.height / 2 - wr.top) / k;
      const x2 = ((toRight ? r.left : r.right) - wr.left) / k;
      const y2 = (r.top + r.height / 2 - wr.top) / k;
      const dx = Math.max(60, Math.abs(x2 - x1) * 0.45) * (toRight ? 1 : -1);
      next.push({ id, x: x2, y: y2, d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${(x1 + dx).toFixed(1)} ${(y1 + 18).toFixed(1)} ${(x2 - dx).toFixed(1)} ${(y2 + 18).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}` });
    }
    setPaths(next);
  }, [active]);

  const groups = Object.keys(stack) as (keyof typeof stack)[];
  return (
    <Zone id="tools" n={n} title={dict.stack.title} intro={dict.stack.hint}>
      <div className="d4-tools" ref={wrap} onMouseLeave={() => setHot(null)}>
        <div className="d4-tool-groups">
          {groups.map((g) => (
            <Pin key={g} id={`tools-${g}`} className="d4-tagsheet" labelledBy={`tg-${g}`}>
              <h3 id={`tg-${g}`} className="d4-h4">
                {dict.stack.groups[g]}
              </h3>
              <ul className="d4-tags">
                {stack[g].map((t) => {
                  const c = projectsUsing(t).length;
                  return (
                    <li key={t}>
                      {c ? (
                        <button
                          type="button"
                          className={`d4-tag${active === t ? " is-on" : ""}`}
                          data-tool={t}
                          aria-pressed={sel === t}
                          onMouseEnter={() => setHot(t)}
                          onFocus={() => setHot(t)}
                          onBlur={() => setHot(null)}
                          onClick={() => setSel(sel === t ? null : t)}
                        >
                          {t}
                          <span className="d4-tag-n">{c}</span>
                        </button>
                      ) : (
                        <span className="d4-tag is-plain">{t}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Pin>
          ))}
        </div>
        <Pin id="tools-rail" className="d4-rail" labelledBy="tools-rail-t">
          <h3 id="tools-rail-t" className="d4-h4">
            {s.projects}
          </h3>
          <ol>
            {projects.map((p) => {
              const hit = used.includes(p.id);
              return (
                <li key={p.id} data-proj={p.id} className={active ? (hit ? "is-hit" : "is-dim") : undefined}>
                  <span>{names[p.id].name}</span>
                  <span className="d4-rail-year">{p.year}</span>
                </li>
              );
            })}
          </ol>
        </Pin>
        <svg className="d4-strings" aria-hidden="true">
          <AnimatePresence>
            {paths.map((p, i) => (
              <motion.g key={`${active}-${p.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }}>
                <motion.path
                  d={p.d}
                  className="d4-string"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, delay: i * 0.025, ease: [0.3, 0.7, 0.2, 1] }}
                />
                <circle className="d4-knot" cx={p.x} cy={p.y} r={4} />
              </motion.g>
            ))}
          </AnimatePresence>
        </svg>
        <p className="d4-tool-out" aria-live="polite">
          {active ? (
            <>
              <strong>{active}</strong>
              {dict.stack.usedIn}
              {used.map((id) => names[id].name).join(", ")}
            </>
          ) : (
            dict.stack.pick
          )}
        </p>
      </div>
    </Zone>
  );
}

/* ------------------------------------------------------------------ recommendations */

export function Proof({ dict, n }: P & { n?: string }) {
  return (
    <Zone id="proof" n={n} title={dict.proof.title}>
      <ul className="d4-polaroids">
        {dict.proof.items.map((q, i) => (
          <Pin as="li" key={q.name} id={`rec-${i}`} className="d4-polaroid" labelledBy={`rec-${i}-n`} tilt={[-1.8, 1.2, -0.6][i]}>
            <span className="d4-tape" aria-hidden="true" />
            <figure>
              <blockquote>
                <p className="d4-quote">{q.quote}</p>
                <p className="d4-quote-more">{q.text}</p>
              </blockquote>
              <figcaption>
                <span id={`rec-${i}-n`} className="d4-who">
                  {q.name}
                </span>
                <span>{q.role}</span>
                <span className="d4-rel">{q.relation}</span>
              </figcaption>
            </figure>
          </Pin>
        ))}
      </ul>
    </Zone>
  );
}

/* ------------------------------------------------------------------ documents */

type Entry = { id: string; name: string; detail: string; when: string; moved?: string; kind?: string };

function DocLinks({ id, name, dict }: { id: string; name: string; dict: Dict }) {
  const c = credentials[id];
  if (!c?.pdf && !c?.online) return null;
  return (
    <p className="d4-clip">
      <Clip />
      {c.online ? (
        <a className="d4-link" href={c.online} target="_blank" rel="noopener noreferrer">
          {dict.ui.viewer.online}
          <span className="d4-sr"> ({name})</span>
          <Arrow />
        </a>
      ) : null}
      {c.pdf ? (
        <a className="d4-link" href={c.pdf} target="_blank" rel="noopener noreferrer">
          {dict.ui.viewer.pdf}
          <span className="d4-sr"> ({name})</span>
          <Arrow />
        </a>
      ) : null}
    </p>
  );
}

function Doc({ e, dict, big }: { e: Entry; dict: Dict; big?: boolean }) {
  const c = credentials[e.id];
  return (
    <Pin as="li" id={`doc-${e.id}`} className={`d4-doc${c?.image ? " has-scan" : ""}${c?.wide ? " is-wide" : ""}${big ? " is-big" : ""}`} labelledBy={`doc-${e.id}-t`}>
      {c?.image ? (
        <span className="d4-scan">
          <Image src={c.image} alt="" width={c.wide ? 1400 : 990} height={c.wide ? 1000 : 1400} sizes={big ? "(max-width: 900px) 80vw, 340px" : "(max-width: 900px) 40vw, 220px"} loading="lazy" />
        </span>
      ) : null}
      <div className="d4-doc-text">
        <p className="d4-meta">
          {e.kind ? `${e.kind} · ` : ""}
          {e.when}
        </p>
        <h4 id={`doc-${e.id}-t`} className="d4-h4">
          {e.name}
        </h4>
        <p className="d4-detail">{e.detail}</p>
        {e.moved ? <p className="d4-moved">{e.moved}</p> : null}
        <DocLinks id={e.id} name={e.name} dict={dict} />
      </div>
    </Pin>
  );
}

export function Education({ dict, n }: P & { n?: string }) {
  const e = dict.education;
  const l = dict.languages;
  return (
    <Zone id="education" n={n} title={e.title}>
      <div className="d4-edu">
        <div className="d4-edu-block is-uni">
          <h3 className="d4-label">{e.universities.title}</h3>
          <ul className="d4-docs">
            {e.universities.items.map((x) => (
              <Doc key={x.id} e={x} dict={dict} />
            ))}
          </ul>
        </div>
        <div className="d4-edu-block is-lang">
          <h3 className="d4-label">{l.title}</h3>
          <Pin id="languages" className="d4-sticky is-lang" label={l.title} tilt={1.4}>
            <ul className="d4-langs">
              {l.items.map((x) => (
                <li key={x.name}>
                  <span className="d4-lang">{x.name}</span>
                  <span>{x.level}</span>
                </li>
              ))}
            </ul>
          </Pin>
        </div>
        <div className="d4-edu-block is-cert">
          <h3 className="d4-label">{e.certificates.title}</h3>
          <ul className="d4-docs">
            {e.certificates.items.map((x) => (
              <Doc key={x.id} e={x} dict={dict} />
            ))}
          </ul>
        </div>
      </div>
    </Zone>
  );
}

export function Awards({ dict, n }: P & { n?: string }) {
  return (
    <Zone id="awards" n={n} title={dict.awards.title}>
      <ul className="d4-docs is-awards">
        {dict.awards.items.map((x) => (
          <Doc key={x.id} e={x} dict={dict} big />
        ))}
      </ul>
    </Zone>
  );
}

/* ------------------------------------------------------------------ all projects: the ledger */

const FOLD = 10;

export function Ledger({ dict, s, n }: P & { n?: string }) {
  const { openProject } = useBoard();
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const [all, setAll] = useState(false);
  const lab = dict.projects.labels;
  const items = dict.projects.items as Record<string, { name: string; text: string }>;
  const matching = projects.filter((p) => kind === "all" || p.kind === kind);
  const shown = all ? matching : matching.slice(0, FOLD);
  const count = (k: ProjectKind | "all") => projects.filter((p) => k === "all" || p.kind === k).length;
  return (
    <Zone id="projects" n={n} title={dict.projects.title} intro={dict.projects.intro}>
      <Pin id="ledger" className="d4-ledger" label={dict.projects.title} tilt={0.3}>
        <div className="d4-filter" role="group" aria-label={dict.projects.title}>
          {(["all", ...projectKinds] as const).map((k) => (
            <button key={k} type="button" className="d4-filter-btn" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {k === "all" ? lab.all : lab.kinds[k]}
              <span className="d4-filter-n">{count(k)}</span>
            </button>
          ))}
        </div>
        <div className="d4-ledger-head" aria-hidden="true">
          <span>{s.projects}</span>
          <span>{lab.fields.type}</span>
          <span>{lab.fields.role}</span>
          <span>{lab.fields.stack}</span>
          <span>{lab.fields.status}</span>
        </div>
        <ul className="d4-ledger-rows">
          {shown.map((p) => {
            const t = items[p.id];
            const link = p.url ?? p.repo;
            const has = p.id in shots;
            return (
              <li key={p.id} className="d4-ledger-row">
                <div className="d4-ledger-name">
                  <h3 className="d4-h4">
                    <span className="d4-year">{p.year}</span>
                    {t.name}
                  </h3>
                  <p>{t.text}</p>
                  <div className="d4-ledger-acts">
                    {has ? (
                      <button type="button" className="d4-link is-btn" onClick={(e) => openProject(p.id, e.currentTarget)}>
                        {s.open}
                        <span className="d4-sr"> ({t.name})</span>
                      </button>
                    ) : null}
                    {link ? (
                      <a className="d4-link" href={link} target="_blank" rel="noopener noreferrer">
                        {p.url ? (p.url.includes("github.com") ? dict.ui.openRepo : dict.ui.visit) : dict.ui.code}
                        <span className="d4-sr"> ({t.name})</span>
                        <Arrow />
                      </a>
                    ) : null}
                  </div>
                </div>
                <dl className="d4-ledger-facts">
                  <div>
                    <dt>{lab.fields.type}</dt>
                    <dd>{lab.types[p.type]}</dd>
                  </div>
                  <div>
                    <dt>{lab.fields.role}</dt>
                    <dd>{lab.roles[p.role]}</dd>
                  </div>
                  <div>
                    <dt>{lab.fields.stack}</dt>
                    <dd>{p.stack.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>{lab.fields.status}</dt>
                    <dd>
                      <span className="d4-status" data-status={p.status}>
                        {lab.status[p.status]}
                      </span>
                    </dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>
        {matching.length > FOLD ? (
          <button type="button" className="d4-btn is-quiet d4-fold" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? lab.showLess : lab.showAll.replace("{n}", String(matching.length))}
          </button>
        ) : null}
      </Pin>
    </Zone>
  );
}

/* ------------------------------------------------------------------ start a project */

export function Start({ dict, n }: P & { n?: string }) {
  const k = dict.packages;
  return (
    <Zone id="start" n={n} title={k.title} intro={k.intro}>
      <ul className="d4-slips">
        {packages.map((pk, i) => {
          const t = k.items[pk.id];
          return (
            <Pin as="li" key={pk.id} id={`pkg-${pk.id}`} className="d4-slip" labelledBy={`pkg-${pk.id}-t`} tilt={[-0.8, 0.6, -0.4, 0.9][i]}>
              <h3 id={`pkg-${pk.id}-t`} className="d4-h3">
                {t.name}
              </h3>
              <p className="d4-for">{t.for}</p>
              <ul className="d4-points">
                {t.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="d4-price">{pk.price ?? k.quote}</p>
              <a className="d4-btn" href={`mailto:${site.email}?subject=${encodeURIComponent(`${k.subject}: ${t.name}`)}`}>
                {k.ask}
                <span className="d4-sr"> ({t.name})</span>
              </a>
            </Pin>
          );
        })}
      </ul>
    </Zone>
  );
}

/* ------------------------------------------------------------------ contact */

export function Contact({ dict, s, n, langLinks }: P & { n?: string; langLinks: ReactNode }) {
  const { board } = useBoard();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const el = document.createElement("textarea");
      el.value = site.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };
  return (
    <Zone id="contact" n={n} title={dict.contact.title}>
      <div className="d4-contact">
        <Pin id="postcard" className="d4-postcard" label={dict.nav.contact} tilt={-0.5}>
          <p className="d4-lede">{dict.contact.text}</p>
          <a className="d4-mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <div className="d4-actions">
            <button type="button" className="d4-btn is-primary" onClick={copy}>
              {copied ? dict.ui.copied : dict.ui.copy}
            </button>
            <a className="d4-btn is-quiet" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              {dict.contact.linkedin}
              <Arrow />
            </a>
          </div>
          <span className="d4-sr" role="status">
            {copied ? dict.ui.copied : ""}
          </span>
          <p className="d4-where">{dict.contact.location}</p>
        </Pin>
        {board ? (
          <Pin id="colophon" className="d4-memo is-colophon" label={dict.footer.rights} tilt={1.2}>
            <p>{dict.footer.rights}</p>
            <p>{s.built}</p>
            {langLinks}
          </Pin>
        ) : null}
      </div>
    </Zone>
  );
}
