"use client";

import Image from "next/image";
import { Fragment, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { credentials } from "@/content/credentials";
import { packages as packagesList } from "@/content/packages";
import { site, stack } from "@/content/site";
import { Rise, Rule, SectionHead, Split } from "./primitives";

export function Approach({ dict }: { dict: Dict }) {
  return (
    <section id="approach" className="db-section" aria-labelledby="approach-title">
      <SectionHead id="approach" title={dict.approach.title} intro={dict.approach.intro} />
      <ul className="db-rows">
        {dict.approach.roles.map((r) => (
          <li key={r.name} className="db-row-grid db-role">
            <Rule />
            <h3 className="db-h3">{r.name}</h3>
            <p className="db-role-text">{r.text}</p>
            <p className="db-role-proof">{r.proof}</p>
          </li>
        ))}
      </ul>
      <Rule />
    </section>
  );
}

export function Services({ dict }: { dict: Dict }) {
  return (
    <section id="services" className="db-section" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} />
      <ul className="db-matrix">
        {dict.services.items.map((s) => (
          <li key={s.name} className="db-cell">
            <Rule />
            <h3 className="db-h3">{s.name}</h3>
            <p>{s.text}</p>
            <p className="db-cell-tags">{s.tags.join(", ")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Experience({ dict }: { dict: Dict }) {
  return (
    <section id="experience" className="db-section" aria-labelledby="experience-title">
      <SectionHead id="experience" title={dict.experience.title} />
      <ul className="db-rows">
        {dict.experience.items.map((x) => (
          <li key={x.role + x.when} className="db-row-grid db-exp">
            <Rule />
            <p className="db-exp-when">
              <span>{x.when}</span>
              <span>{x.where}</span>
            </p>
            <h3 className="db-h3">
              {x.role}
              <span className="db-exp-org">{x.org}</span>
            </h3>
            <p className="db-exp-text">{x.text}</p>
          </li>
        ))}
      </ul>
      <Rule />
    </section>
  );
}

export function Tools({ dict }: { dict: Dict }) {
  return (
    <section id="tools" className="db-section" aria-labelledby="tools-title">
      <SectionHead id="tools" title={dict.stack.title} />
      <ul className="db-rows">
        {(Object.keys(stack) as (keyof typeof stack)[]).map((g) => (
          <li key={g} className="db-row-grid db-tools">
            <Rule />
            <h3 className="db-tools-group">{dict.stack.groups[g]}</h3>
            <ul className="db-tools-list">
              {stack[g].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <Rule />
    </section>
  );
}

export function Proof({ dict }: { dict: Dict }) {
  return (
    <section id="proof" className="db-section" aria-labelledby="proof-title">
      <SectionHead id="proof" title={dict.proof.title} />
      <ul className="db-rows">
        {dict.proof.items.map((p) => (
          <li key={p.name} className="db-row-grid db-say">
            <Rule />
            <Rise className="db-say-text">
              <p>{p.text}</p>
            </Rise>
            <div className="db-say-who">
              <h3 className="db-h3">{p.name}</h3>
              <p>{p.role}</p>
              <p className="db-muted">{p.relation}</p>
            </div>
          </li>
        ))}
      </ul>
      <Rule />
      <p className="db-note">{dict.proof.note}</p>
    </section>
  );
}

type Entry = { id: string; name: string; detail: string; when: string; moved?: string };

// A scan or a photo of the document, and a PDF, when the entry has them (see src/content/credentials.ts).
function Docs({ id, dict, name }: { id: string; dict: Dict; name: string }) {
  const c = credentials[id];
  if (!c || (!c.image && !c.pdf)) return null;
  return (
    <div className="db-docs">
      {c.image ? (
        <a className="db-doc-thumb" href={c.image} target="_blank" rel="noopener noreferrer">
          <Image src={c.image} alt="" width={160} height={112} sizes="10rem" />
          <span className="db-sr">
            {dict.ui.viewer.scan} ({name})
          </span>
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
            {e.moved ? (
              <li className="db-moved" aria-hidden="false">
                <svg viewBox="0 0 24 40" width="20" height="34" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
                  <path d="M12 38V6M4 14l8-8 8 8" />
                </svg>
                <span>{e.moved}</span>
              </li>
            ) : null}
            <li className={`db-row-grid db-edu${credentials[e.id] ? " has-doc" : ""}`}>
              <Rule />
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

export function Education({ dict }: { dict: Dict }) {
  const e = dict.education;
  return (
    <section id="education" className="db-section" aria-labelledby="education-title">
      <SectionHead id="education" title={e.title} />
      <EntryList id="edu-uni" title={e.universities.title} items={e.universities.items} dict={dict} />
      <EntryList id="edu-cert" title={e.certificates.title} items={e.certificates.items} dict={dict} />
      <Rule />
    </section>
  );
}

export function Languages({ dict }: { dict: Dict }) {
  const m = dict.languages;
  return (
    <section id="languages" className="db-section db-section-slim" aria-labelledby="languages-title">
      <SectionHead id="languages" title={m.title} />
      <ul className="db-langs">
        {m.items.map((l) => (
          <li key={l.name}>
            <Rule />
            <p className="db-lang-name">{l.name}</p>
            <p className="db-lang-level">{l.level}</p>
          </li>
        ))}
      </ul>
      <Rule />
    </section>
  );
}

function MiniList({ title, items, id, dict }: { title: string; items: readonly Entry[]; id: string; dict: Dict }) {
  return (
    <div className="db-mini-block">
      <h3 className="db-h3 db-edu-sub" id={id}>
        {title}
      </h3>
      <ul className="db-mini" aria-labelledby={id}>
        {items.map((e) => (
          <li key={e.id}>
            <Rule />
            <p className="db-edu-when">{e.when}</p>
            <h4 className="db-pub-name">{e.name}</h4>
            <p className="db-edu-detail">{e.detail}</p>
            <Docs id={e.id} dict={dict} name={e.name} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Publications and awards are two lists that can grow: add entries to the dictionaries.
export function Recognition({ dict }: { dict: Dict }) {
  const r = dict.recognition;
  return (
    <section id="recognition" className="db-section db-section-slim" aria-labelledby="recognition-title">
      <SectionHead id="recognition" title={r.title} />
      <div className="db-recog">
        <MiniList id="rec-pub" title={r.publications.title} items={r.publications.items} dict={dict} />
        <MiniList id="rec-awd" title={r.awards.title} items={r.awards.items} dict={dict} />
      </div>
      <Rule />
    </section>
  );
}

export function Packages({ dict }: { dict: Dict }) {
  const k = dict.packages;
  return (
    <section id="packages" className="db-section db-packs" aria-labelledby="packages-title">
      <div className="db-slab">
        <SectionHead id="packages" title={k.title} intro={k.intro} />
        <ul className="db-pack-grid">
          {packagesList.map((pk) => {
            const t = k.items[pk.id];
            return (
              <li key={pk.id} className="db-pack">
                <h3 className="db-pack-name">{t.name}</h3>
                <p className="db-pack-for">{t.for}</p>
                <ul className="db-pack-points">
                  {t.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="db-pack-price">{pk.price ?? k.quote}</p>
                <a className="db-btn" href={`mailto:${site.email}?subject=${encodeURIComponent(`${k.subject}: ${t.name}`)}`}>
                  {k.ask}
                  <span className="db-sr"> ({t.name})</span>
                </a>
              </li>
            );
          })}
        </ul>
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
