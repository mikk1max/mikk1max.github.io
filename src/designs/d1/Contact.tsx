"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";
import { packages } from "@/content/packages";
import { site } from "@/content/site";
import { useWs } from "./model";
import { Arrow, Head, Section } from "./ui";

const mailto = (subject: string, body = "") => `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

// Start a project: pick the closest package; the choice also carries over to the contact console.
export function Start() {
  const { dict, pkg, setPkg } = useWs();
  const reduce = useReducedMotion();
  const k = dict.packages;
  const sel = pkg === "other" ? packages[0].id : pkg;
  const t = k.items[sel];
  const price = packages.find((x) => x.id === sel)?.price;
  return (
    <Section id="start" className="d1-start">
      <Head id="start" title={k.title} intro={k.intro} />
      <div className="d1-start-grid">
        <div className="d1-start-pick" role="radiogroup" aria-label={k.title}>
          {packages.map((p, i) => {
            const on = p.id === sel;
            return (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                data-id={p.id}
                className={`d1-opt${on ? " is-on" : ""}`}
                onClick={() => setPkg(p.id)}
                onKeyDown={(e) => {
                  const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const n = packages[(i + d + packages.length) % packages.length].id;
                  setPkg(n);
                  (e.currentTarget.parentElement?.querySelector(`[data-id="${n}"]`) as HTMLElement | null)?.focus();
                }}
              >
                <span className="d1-opt-radio" aria-hidden="true" />
                <span className="d1-opt-text">
                  <span className="d1-opt-name">{k.items[p.id].name}</span>
                  <span className="d1-opt-for">{k.items[p.id].for}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="d1-start-detail" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={sel}
              initial={reduce ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.26, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <h3 className="d1-h3">{t.name}</h3>
              <p className="d1-body">{t.for}</p>
              <ul className="d1-points">
                {t.points.map((x) => (
                  <li key={x}>
                    <Check />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <div className="d1-start-foot">
                <p className="d1-price">{price ?? k.quote}</p>
                <a className="d1-btn" href={mailto(`${k.subject}: ${t.name}`)}>
                  {k.ask}
                  <span className="d1-sr"> ({t.name})</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

// Contact: a small console that builds a real mailto link from what you type.
export function Contact() {
  const { dict, s, pkg, setPkg } = useWs();
  const id = useId();
  const k = dict.packages;
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState<"mail" | "link" | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const topic = pkg === "other" ? s.consoleOther : k.items[pkg].name;
  const subject = `${k.subject}: ${topic}${name.trim() ? `, ${name.trim()}` : ""}`;
  const body = [msg.trim(), name.trim()].filter(Boolean).join("\n\n");
  const href = mailto(subject, body);

  const copy = async (text: string, what: "mail" | "link") => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(what);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 2000);
  };

  return (
    <Section id="contact" className="d1-contact">
      <Head id="contact" title={dict.contact.title} intro={dict.contact.text} />
      <div className="d1-contact-grid">
        <form className="d1-console" onSubmit={(e) => (e.preventDefault(), (window.location.href = href))}>
          <div className="d1-console-bar" aria-hidden="true">
            <span>contact.sh</span>
          </div>
          <div className="d1-console-body">
            <div className="d1-field">
              <label htmlFor={`${id}-to`}>{s.consoleTo}</label>
              <output id={`${id}-to`} className="d1-field-static">
                {site.email}
              </output>
            </div>
            <div className="d1-field">
              <label htmlFor={`${id}-name`}>{s.consoleName}</label>
              <input id={`${id}-name`} type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={s.consoleNameHint} autoComplete="name" />
            </div>
            <div className="d1-field">
              <label htmlFor={`${id}-topic`}>{k.subject}</label>
              <span className="d1-select">
                <select id={`${id}-topic`} value={pkg} onChange={(e) => setPkg(e.target.value as typeof pkg)}>
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {k.items[p.id].name}
                    </option>
                  ))}
                  <option value="other">{s.consoleOther}</option>
                </select>
              </span>
            </div>
            <div className="d1-field is-area">
              <label htmlFor={`${id}-msg`}>{s.consoleMessage}</label>
              <textarea id={`${id}-msg`} rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={s.consoleMessageHint} />
            </div>
            <div className="d1-console-out">
              <p className="d1-console-label">{s.consoleOut}</p>
              <code className="d1-console-link">{decodeURIComponent(href)}</code>
            </div>
            <div className="d1-console-actions">
              <button type="submit" className="d1-btn">
                {dict.hero.primary}
              </button>
              <button type="button" className="d1-btn is-ghost" onClick={() => copy(href, "link")}>
                {copied === "link" ? dict.ui.copied : s.copyLink}
              </button>
            </div>
            <p className="d1-note">{s.consoleNote}</p>
          </div>
        </form>

        <div className="d1-reach">
          <a className="d1-mail" href={`mailto:${site.email}`}>
            {site.email.split("@")[0]}
            <wbr />@{site.email.split("@")[1]}
          </a>
          <div className="d1-reach-row">
            <button type="button" className="d1-link" onClick={() => copy(site.email, "mail")}>
              {copied === "mail" ? dict.ui.copied : dict.ui.copy}
            </button>
            <a className="d1-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              {dict.contact.linkedin}
              <Arrow />
            </a>
            <a className="d1-link" href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
              <Arrow />
            </a>
          </div>
          <p className="d1-body">{dict.contact.location}</p>
          <span className="d1-sr" role="status">
            {copied ? dict.ui.copied : ""}
          </span>
        </div>
      </div>
    </Section>
  );
}
