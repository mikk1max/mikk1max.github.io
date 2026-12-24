"use client";

import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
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

export function Education({ dict }: { dict: Dict }) {
  return (
    <section id="education" className="db-section" aria-labelledby="education-title">
      <SectionHead id="education" title={dict.education.title} />
      <ul className="db-rows">
        {dict.education.items.map((e) => (
          <li key={e.name + e.when} className="db-row-grid db-edu">
            <Rule />
            <p className="db-edu-when">{e.when}</p>
            <h3 className="db-h3">{e.name}</h3>
            <p className="db-edu-detail">{e.detail}</p>
          </li>
        ))}
      </ul>
      <Rule />
      <div className="db-edu-foot">
        <p>{dict.education.languages}</p>
        <p>{dict.education.publication}</p>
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
