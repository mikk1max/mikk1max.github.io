"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Fragment, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { projectsUsing, stack, type Lang } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import { EASE, Rise, Words, usePin } from "./fx";
import { s3 } from "./strings";

/* ------------------------------------------------------------ how I work: four roles, one pinned scene */

export function Approach({ dict }: { dict: Dict }) {
  const a = dict.approach;
  const n = a.roles.length;
  const ref = useRef<HTMLElement>(null);
  const pin = usePin();
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));

  const go = (j: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((j + 0.5) / n) * run, behavior: "smooth" });
  };

  return (
    <section id="d3-approach" ref={ref} className="d3-roles" aria-labelledby="d3-roles-title" style={{ ["--n" as string]: n }}>
      <div className="d3-roles-stage">
        <header className="d3-roles-head">
          <Words id="d3-roles-title" className="d3-h2" text={a.title} />
          <p className="d3-intro">{a.intro}</p>
          <ol className="d3-roles-nav" aria-label={a.title}>
            {a.roles.map((r, j) => (
              <li key={r.name}>
                <button type="button" aria-current={pin && j === i ? "step" : undefined} onClick={() => go(j)}>
                  {r.name}
                </button>
              </li>
            ))}
          </ol>
        </header>
        <ol className="d3-roles-list">
          {a.roles.map((r, j) => (
            <li key={r.name} className="d3-role" data-on={j === i ? "" : undefined}>
              <h3 className="d3-role-name">{r.name}</h3>
              <p className="d3-role-text">{r.text}</p>
              <p className="d3-role-proof">
                <span>{a.proofLabel}</span> {r.proof}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ services: a quiet printed list */

export function Services({ dict }: { dict: Dict }) {
  const s = dict.services;
  return (
    <section id="d3-services" className="d3-svc d3-inv" aria-labelledby="d3-svc-title">
      <div className="d3-svc-in">
        <header className="d3-head">
          <Words id="d3-svc-title" className="d3-h2" text={s.title} />
        </header>
        <ul className="d3-svc-list">
          {s.items.map((x, k) => (
            <Rise as="li" key={x.name} className="d3-svc-item" delay={k * 0.05}>
              <h3 className="d3-svc-name">{x.name}</h3>
              <div className="d3-svc-body">
                <p>{x.text}</p>
                <p className="d3-svc-tags">{x.tags.join(" / ")}</p>
              </div>
            </Rise>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ experience: a timeline that draws itself */

export function Experience({ dict }: { dict: Dict }) {
  const e = dict.experience;
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <section id="d3-experience" className="d3-exp" aria-labelledby="d3-exp-title">
      <header className="d3-head">
        <Words id="d3-exp-title" className="d3-h2" text={e.title} />
      </header>
      <ol ref={list} className="d3-exp-list">
        <motion.span className="d3-exp-line d3-fx" aria-hidden="true" style={{ scaleY: line }} />
        {e.items.map((x) => (
          <li key={x.org + x.when} className="d3-exp-item">
            <motion.i
              className="d3-exp-dot d3-fx"
              aria-hidden="true"
              initial={{ scale: 0.3, opacity: 0.3 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -45% 0px" }}
              transition={{ duration: 0.5, ease: EASE }}
            />
            <Rise>
              <p className="d3-exp-when">{x.when}</p>
              <h3 className="d3-exp-role">{x.role}</h3>
              <p className="d3-exp-org">
                {x.org}
                <span>{x.where}</span>
              </p>
              <p className="d3-exp-text">{x.text}</p>
            </Rise>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------ tools: a field of names that answers */

export function Tools({ dict }: { dict: Dict }) {
  const st = dict.stack;
  const reduce = useReducedMotion();
  const [sel, setSel] = useState<string | null>(null);
  const used = sel ? projectsUsing(sel) : [];
  const names = dict.projects.items as Record<string, { name: string }>;
  const thumbs = used.filter((p) => p.id in shots).slice(0, 3);
  const groups = Object.keys(stack) as (keyof typeof stack)[];
  return (
    <section id="d3-tools" className="d3-tools" aria-labelledby="d3-tools-title">
      <header className="d3-head">
        <Words id="d3-tools-title" className="d3-h2" text={st.title} />
        <p className="d3-intro">{st.hint}</p>
      </header>
      <div className="d3-tools-grid">
        <div className="d3-field" data-sel={sel ? "" : undefined}>
          {groups.map((g) => (
            <div key={g} className="d3-field-group">
              <h3 className="d3-field-label">{st.groups[g]}</h3>
              <ul>
                {stack[g].map((t) => {
                  const n = projectsUsing(t).length;
                  return (
                    <li key={t}>
                      {n ? (
                        <button
                          type="button"
                          className="d3-tool"
                          aria-pressed={sel === t}
                          onPointerEnter={(e) => e.pointerType === "mouse" && setSel(t)}
                          onFocus={() => setSel(t)}
                          onClick={() => setSel(t)}
                        >
                          {t}
                          <sup>{n}</sup>
                        </button>
                      ) : (
                        <span className="d3-tool is-plain">{t}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <aside className="d3-readout" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {sel ? (
              <motion.div
                key={sel}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <p className="d3-readout-n" aria-hidden="true">
                  {used.length}
                </p>
                <p className="d3-readout-line">
                  <strong>{sel}</strong>
                  {st.usedIn}
                  {used.map((p) => names[p.id].name).join(", ")}
                </p>
                {thumbs.length ? (
                  <div className="d3-readout-thumbs" aria-hidden="true">
                    {thumbs.map((p) => (
                      <Image key={p.id} src={shotSrc(p.id, "desktop", "light")} alt="" width={1440} height={900} sizes="9rem" />
                    ))}
                  </div>
                ) : null}
              </motion.div>
            ) : (
              <motion.p key="none" className="d3-readout-pick" initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {st.pick}
              </motion.p>
            )}
          </AnimatePresence>
        </aside>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ what people say: one voice per screen */

export function Proof({ dict, lang }: { dict: Dict; lang: Lang }) {
  const q = s3[lang];
  const items = dict.proof.items;
  const n = items.length;
  const ref = useRef<HTMLDivElement>(null);
  const pin = usePin();
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));

  const go = (j: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((j + 0.5) / n) * run, behavior: "smooth" });
  };

  return (
    <section id="d3-proof" className="d3-proof" aria-labelledby="d3-proof-title">
      <header className="d3-head">
        <Words id="d3-proof-title" className="d3-h2" text={dict.proof.title} />
      </header>
      <div ref={ref} className="d3-quotes" style={{ ["--n" as string]: n }}>
        <div className="d3-quotes-stage">
          <ul className="d3-quotes-list">
            {items.map((x, k) => {
              const words = `${q.open}${x.quote}${q.close}`.split(" ");
              return (
                <li key={x.name} className="d3-quote" data-on={k === i ? "" : undefined}>
                  <figure>
                    <blockquote>
                      <p className="d3-quote-text">
                        {words.map((w, j) => (
                          <Fragment key={j}>
                            <span className="d3-w">
                              <span className="d3-wi" style={{ ["--i" as string]: j }}>
                                {w}
                              </span>
                            </span>
                            {j < words.length - 1 ? " " : null}
                          </Fragment>
                        ))}
                      </p>
                    </blockquote>
                    <figcaption className="d3-quote-who">
                      <span className="d3-quote-name">{x.name}</span>
                      <span className="d3-quote-role">
                        {x.role}. {x.relation}
                      </span>
                    </figcaption>
                    <p className="d3-quote-more">{x.text}</p>
                  </figure>
                </li>
              );
            })}
          </ul>
          <ol className="d3-quotes-nav" aria-label={dict.proof.title}>
            {items.map((x, j) => (
              <li key={x.name}>
                <button type="button" aria-current={pin && j === i ? "step" : undefined} onClick={() => go(j)}>
                  {x.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
