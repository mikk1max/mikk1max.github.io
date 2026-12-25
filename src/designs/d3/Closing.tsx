"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { packages, type PackageId } from "@/content/packages";
import { site } from "@/content/site";
import { Arrow, EASE, Rise, Words } from "./fx";

// The closing scene: pick the kind of work, then write. One choice, one next step.
function Start({ dict }: { dict: Dict }) {
  const k = dict.packages;
  const reduce = useReducedMotion();
  const [sel, setSel] = useState<PackageId>(packages[0].id);
  const t = k.items[sel];
  const price = packages.find((x) => x.id === sel)?.price;
  return (
    <section id="d3-start" className="d3-start" aria-labelledby="d3-start-title">
      <header className="d3-head">
        <Words id="d3-start-title" className="d3-h2" text={k.title} />
        <p className="d3-intro">{k.intro}</p>
      </header>
      <div className="d3-start-grid">
        <div className="d3-start-pick" role="radiogroup" aria-label={k.title}>
          {packages.map((pk) => {
            const on = pk.id === sel;
            return (
              <button
                key={pk.id}
                type="button"
                role="radio"
                aria-checked={on}
                data-id={pk.id}
                tabIndex={on ? 0 : -1}
                className="d3-start-opt"
                onClick={() => setSel(pk.id)}
                onKeyDown={(e) => {
                  const i = packages.findIndex((x) => x.id === sel);
                  const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const next = packages[(i + d + packages.length) % packages.length].id;
                  setSel(next);
                  (e.currentTarget.parentElement?.querySelector(`[data-id="${next}"]`) as HTMLElement | null)?.focus();
                }}
              >
                <span className="d3-start-name">{k.items[pk.id].name}</span>
                <span className="d3-start-for">{k.items[pk.id].for}</span>
              </button>
            );
          })}
        </div>
        <div className="d3-start-detail" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={sel}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <p className="d3-start-lead">{t.name}</p>
              <ul className="d3-start-points">
                {t.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="d3-start-price">{price ?? k.quote}</p>
              <a className="d3-btn" href={`mailto:${site.email}?subject=${encodeURIComponent(`${k.subject}: ${t.name}`)}`}>
                {k.ask}
                <span className="d3-sr"> ({t.name})</span>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Contact({ dict }: { dict: Dict }) {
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
  const c = dict.contact;
  return (
    <section id="d3-contact" className="d3-contact" aria-labelledby="d3-contact-title">
      <Words id="d3-contact-title" className="d3-contact-title" text={c.title} step={0.07} />
      <Rise className="d3-contact-body" delay={0.1}>
        <p className="d3-contact-text">{c.text}</p>
        <p className="d3-contact-mail">
          <span className="d3-sr">{c.email}: </span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <div className="d3-contact-actions">
          <button type="button" className="d3-btn" onClick={copy}>
            {copied ? dict.ui.copied : dict.ui.copy}
          </button>
          <a className="d3-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            {c.linkedin}
            <Arrow dir="ne" />
          </a>
          <span className="d3-sr" role="status">
            {copied ? dict.ui.copied : ""}
          </span>
        </div>
        <p className="d3-contact-where">{c.location}</p>
      </Rise>
    </section>
  );
}

export function Closing({ dict }: { dict: Dict }) {
  return (
    <div className="d3-closing">
      <Start dict={dict} />
      <Contact dict={dict} />
    </div>
  );
}
