"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { allTech, serviceTech, techName } from "./data";
import { EASE, Proof, useDialog, useFine } from "./shared";
import { strings } from "./strings";

// "Word wall": every technology once, set large. Choosing a service lights the ones it is built
// with; pointing at a word marks the services that use it.
export function S2({ dict, lang }: VariantProps) {
  const t = strings[lang];
  const items = dict.services.items;
  const fine = useFine();
  const reduce = useReducedMotion();
  const [sel, setSel] = useState(0);
  const [peek, setPeek] = useState<number | null>(null);
  const [word, setWord] = useState<string | null>(null);
  const { open, node } = useDialog(dict);
  const lit = new Set(serviceTech[peek ?? sel]);
  const users = word ? items.map((_, k) => serviceTech[k].includes(word)) : null;

  const onKey = (e: React.KeyboardEvent, k: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (k + d + items.length) % items.length;
    setSel(n);
    (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
  };

  return (
    <section id="services" className="db-section sv2" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} intro={t.wallHint} />
      <div className="sv2-tabs" role="tablist" aria-label={dict.services.title}>
        {items.map((s, k) => (
          <button
            key={s.name}
            type="button"
            role="tab"
            id={`sv2-tab-${k}`}
            aria-selected={k === sel}
            aria-controls="sv2-panel"
            tabIndex={k === sel ? 0 : -1}
            className="sv2-tab"
            data-used={users ? (users[k] ? "yes" : "no") : undefined}
            onClick={() => setSel(k)}
            onKeyDown={(e) => onKey(e, k)}
            onPointerEnter={fine ? () => setPeek(k) : undefined}
            onPointerLeave={fine ? () => setPeek(null) : undefined}
          >
            {k === sel ? <motion.i layoutId="sv2-bar" className="sv2-bar" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }} /> : null}
            <span className="sv2-tab-name">{s.name}</span>
            <span className="sv2-mark" aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="sv2-body">
        <div className="sv2-panel" role="tabpanel" id="sv2-panel" aria-labelledby={`sv2-tab-${sel}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={sel}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8, transition: { duration: 0.14 } }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p className="sv2-text">{items[sel].text}</p>
              <ul className="db-sr" aria-label={t.tech}>
                {serviceTech[sel].map((x) => (
                  <li key={x}>{techName(x, lang)}</li>
                ))}
              </ul>
              <Proof k={sel} dict={dict} label={t.inPractice} open={open} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="sv2-wallbox">
          <p className="sv2-wall" aria-hidden="true">
            {allTech.map((x, i) => (
              <span
                key={x}
                className="sv2-word"
                data-on={lit.has(x) ? "" : undefined}
                data-hot={word === x ? "" : undefined}
                style={{ ["--i" as string]: i }}
                onPointerEnter={fine ? () => setWord(x) : undefined}
                onPointerLeave={fine ? () => setWord(null) : undefined}
              >
                {techName(x, lang)}
              </span>
            ))}
          </p>
          <p className="sv2-used" aria-hidden="true">
            {word && users ? (
              <>
                <span>{t.usedFor}</span> {t.short.filter((_, k) => users[k]).join(", ")}
              </>
            ) : (
              " "
            )}
          </p>
        </div>
      </div>
      {node}
    </section>
  );
}
