"use client";

import Image from "next/image";
import { Fragment, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { credentials } from "@/content/credentials";
import { site, type Lang } from "@/content/site";
import { DocSpread } from "./docs/DocSpread";
import { Rise, Rule, SectionHead, Split } from "./primitives";

type Entry = {
  id: string;
  name: string;
  detail: string;
  when: string;
  moved?: string;
};

// A scan or a photo of the document, and a PDF, when the entry has them (see src/content/credentials.ts).
function Docs({ id, name }: { id: string; dict: Dict; name: string }) {
  const c = credentials[id];
  const href = c?.pdf ?? c?.online;
  if (!c?.image) return null;
  const thumb = (
    <span className={`db-doc-thumb${c.wide ? " is-wide" : ""}`}>
      <Image src={c.image} alt="" width={160} height={112} sizes="10rem" />
    </span>
  );
  return (
    <div className="db-docs">
      {href ? (
        <a
          className="db-doc-open"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {thumb}
          <span className="db-sr">{name}</span>
        </a>
      ) : (
        thumb
      )}
    </div>
  );
}

function EntryList({
  title,
  items,
  id,
  dict,
}: {
  title: string;
  items: readonly Entry[];
  id: string;
  dict: Dict;
}) {
  return (
    <div className="db-edu-block">
      <h3 className="db-h3 db-edu-sub" id={id}>
        {title}
      </h3>
      <ul className="db-rows" aria-labelledby={id}>
        {items.map((e) => (
          <Fragment key={e.id}>
            <li
              className={`db-row-grid db-edu${credentials[e.id] ? " has-doc" : ""}`}
            >
              <Rule />
              {e.moved ? (
                <span className="db-moved">
                  <svg
                    viewBox="0 0 24 36"
                    width="20"
                    height="30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                    aria-hidden="true"
                  >
                    <path d="M12 34V4M4 12l8-8 8 8" />
                  </svg>
                  <span className="db-moved-text">{e.moved}</span>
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

export function Education({ dict, lang }: { dict: Dict; lang: Lang }) {
  const e = dict.education;
  const m = dict.languages;
  return (
    <section
      id="education"
      className="db-section"
      aria-labelledby="education-title"
    >
      <SectionHead id="education" title={e.title} />
      <EntryList
        id="edu-uni"
        title={e.universities.title}
        items={e.universities.items}
        dict={dict}
      />
      <DocSpread
        id="edu-cert"
        title={e.certificates.title}
        items={e.certificates.items}
        dict={dict}
        lang={lang}
      />
      <DocSpread
        id="edu-award"
        title={dict.awards.title}
        items={dict.awards.items}
        dict={dict}
        lang={lang}
      />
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
    <section
      id="contact"
      className="db-section db-contact"
      aria-labelledby="contact-title"
    >
      <Rule strong />
      <Split
        as="h2"
        id="contact-title"
        className="db-h2 db-contact-title"
        text={dict.contact.title}
      />
      <Rise className="db-contact-text">
        <p>{dict.contact.text}</p>
      </Rise>
      <Rise className="db-contact-mail" delay={0.1}>
        <a href={`mailto:${site.email}`} className="db-mail">
          {site.email}
        </a>
      </Rise>
      <div className="db-contact-actions">
        <button
          type="button"
          className={`db-btn${copied ? " is-done" : ""}`}
          onClick={copy}
        >
          {copied ? dict.ui.copied : dict.ui.copy}
        </button>
        <a
          className="db-link"
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          {dict.contact.linkedin}
        </a>
        <a
          className="db-link"
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <span className="db-sr" role="status">
          {copied ? dict.ui.copied : ""}
        </span>
      </div>
      {site.photo ? (
        <div className="db-contact-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.photo}
            alt=""
            width={1024}
            height={1024}
            loading="lazy"
          />
        </div>
      ) : null}
      <p className="db-contact-where">{dict.contact.location}</p>
    </section>
  );
}
