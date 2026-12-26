"use client";

import Image from "next/image";
import { Fragment, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { credentials } from "@/content/credentials";
import { packages as packagesList } from "@/content/packages";
import { site, type Lang } from "@/content/site";
import { VariantSlot } from "./variants/context";
import { Rise, Rule, SectionHead, Split } from "./primitives";

type Entry = { id: string; name: string; detail: string; when: string; moved?: string };

// A scan or a photo of the document, and a PDF, when the entry has them (see src/content/credentials.ts).
function Docs({ id, dict, name }: { id: string; dict: Dict; name: string }) {
  const c = credentials[id];
  if (!c || (!c.image && !c.pdf && !c.online)) return null;
  return (
    <div className="db-docs">
      {c.image ? (
        <span className={`db-doc-thumb${c.wide ? " is-wide" : ""}`}>
          <Image src={c.image} alt="" width={160} height={112} sizes="10rem" />
        </span>
      ) : null}
      {c.online ? (
        <a className="db-link" href={c.online} target="_blank" rel="noopener noreferrer">
          {dict.ui.viewer.online}
          <span className="db-sr"> ({name})</span>
        </a>
      ) : null}
      {c.pdf ? (
        <a className="db-link" href={c.pdf} target="_blank" rel="noopener noreferrer">
          {dict.ui.viewer.pdf}
          <span className="db-sr"> ({name})</span>
        </a>
      ) : null}
    </div>
  );
}

function EntryList({ title, items, id, dict }: { title: string; items: readonly Entry[]; id: string; dict: Dict }) {
  return (
    <div className="db-edu-block">
      <h3 className="db-h3 db-edu-sub" id={id}>
        {title}
      </h3>
      <ul className="db-rows" aria-labelledby={id}>
        {items.map((e) => (
          <Fragment key={e.id}>
            <li className={`db-row-grid db-edu${credentials[e.id] ? " has-doc" : ""}`}>
              <Rule />
              {e.moved ? (
                <span className="db-moved" role="img" aria-label={e.moved}>
                  <svg viewBox="0 0 24 36" width="20" height="30" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true">
                    <path d="M12 34V4M4 12l8-8 8 8" />
                  </svg>
                </span>
              ) : null}
              <p className="db-edu-when">{e.when}</p>
              <h4 className="db-edu-name">{e.name}</h4>
              <p className="db-edu-detail">{e.detail}</p>
              <Docs id={e.id} dict={dict} name={e.name} />
            </li>
          </Fragment>
        ))}
      </ul>
    </div>
  );
}

function CertsCurrent({ dict }: { dict: Dict }) {
  return <EntryList id="edu-cert" title={dict.education.certificates.title} items={dict.education.certificates.items} dict={dict} />;
}

export function Education({ dict, lang }: { dict: Dict; lang: Lang }) {
  const e = dict.education;
  const m = dict.languages;
  return (
    <section id="education" className="db-section" aria-labelledby="education-title">
      <SectionHead id="education" title={e.title} />
      <EntryList id="edu-uni" title={e.universities.title} items={e.universities.items} dict={dict} />
      <VariantSlot section="certs" current={CertsCurrent} dict={dict} lang={lang} />
      <div className="db-edu-block">
        <h3 className="db-h3 db-edu-sub" id="edu-lang">
          {m.title}
        </h3>
        <ul className="db-langs" aria-labelledby="edu-lang">
          {m.items.map((l) => (
            <li key={l.name}>
              <p className="db-lang-name">{l.name}</p>
              <p className="db-lang-level">{l.level}</p>
            </li>
          ))}
        </ul>
      </div>
      <Rule />
    </section>
  );
}

// Awards and publications live in one list. Add an entry to `awards.items` in the dictionaries (and,
// optionally, a scan or PDF in src/content/credentials.ts) and a new card appears.
export function Awards({ dict }: { dict: Dict }) {
  const r = dict.awards;
  return (
    <section id="awards" className="db-section" aria-labelledby="awards-title">
      <SectionHead id="awards" title={r.title} />
      <ul className="db-awards">
        {r.items.map((e) => {
          const c = credentials[e.id];
          return (
            <li key={e.id} className="db-award">
              {c?.image ? (
                <span className="db-award-doc">
                  <Image src={c.image} alt="" width={640} height={450} sizes="(min-width: 900px) 24rem, 90vw" />
                </span>
              ) : null}
              <p className="db-edu-when">
                {e.kind} · {e.when}
              </p>
              <h3 className="db-award-name">{e.name}</h3>
              <p className="db-edu-detail">{e.detail}</p>
              {c?.online ? (
                <a className="db-link" href={c.online} target="_blank" rel="noopener noreferrer">
                  {dict.ui.viewer.online}
                  <span className="db-sr"> ({e.name})</span>
                </a>
              ) : null}
              {c?.pdf ? (
                <a className="db-link" href={c.pdf} target="_blank" rel="noopener noreferrer">
                  {dict.ui.viewer.pdf}
                  <span className="db-sr"> ({e.name})</span>
                </a>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// Which kind of work are you after? One choice, one clear next step.
export function Start({ dict }: { dict: Dict }) {
  const k = dict.packages;
  const [sel, setSel] = useState<(typeof packagesList)[number]["id"]>(packagesList[0].id);
  const t = k.items[sel];
  const price = packagesList.find((x) => x.id === sel)?.price;
  return (
    <section id="start" className="db-section" aria-labelledby="start-title">
      <SectionHead id="start" title={k.title} intro={k.intro} />
      <div className="db-start">
        <div className="db-start-pick" role="radiogroup" aria-label={k.title}>
          {packagesList.map((pk) => {
            const on = pk.id === sel;
            return (
              <button
                key={pk.id}
                type="button"
                role="radio"
                aria-checked={on}
                className={`db-start-opt${on ? " is-on" : ""}`}
                onClick={() => setSel(pk.id)}
                onKeyDown={(e) => {
                  const i = packagesList.findIndex((x) => x.id === sel);
                  const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const n = packagesList[(i + d + packagesList.length) % packagesList.length].id;
                  setSel(n);
                  (e.currentTarget.parentElement?.querySelector(`[data-id="${n}"]`) as HTMLElement | null)?.focus();
                }}
                data-id={pk.id}
                tabIndex={on ? 0 : -1}
              >
                {k.items[pk.id].name}
              </button>
            );
          })}
        </div>
        <div className="db-start-detail" aria-live="polite">
          <p className="db-start-for">{t.for}</p>
          <ul className="db-start-points">
            {t.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="db-start-price">{price ?? k.quote}</p>
          <a className="db-btn" href={`mailto:${site.email}?subject=${encodeURIComponent(`${k.subject}: ${t.name}`)}`}>
            {k.ask}
            <span className="db-sr"> ({t.name})</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Contact({ dict }: { dict: Dict }) {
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
    <section id="contact" className="db-section db-contact" aria-labelledby="contact-title">
      <Rule strong />
      <Split as="h2" id="contact-title" className="db-h2 db-contact-title" text={dict.contact.title} />
      <Rise className="db-contact-text">
        <p>{dict.contact.text}</p>
      </Rise>
      <Rise className="db-contact-mail" delay={0.1}>
        <a href={`mailto:${site.email}`} className="db-mail">
          {site.email}
        </a>
      </Rise>
      <div className="db-contact-actions">
        <button type="button" className="db-btn" onClick={copy}>
          {copied ? dict.ui.copied : dict.ui.copy}
        </button>
        <a className="db-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
          {dict.contact.linkedin}
        </a>
        <span className="db-sr" role="status">
          {copied ? dict.ui.copied : ""}
        </span>
      </div>
      <p className="db-contact-where">{dict.contact.location}</p>
    </section>
  );
}
