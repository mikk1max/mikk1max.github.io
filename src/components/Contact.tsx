"use client";

import { useState } from "react";
import type { Dict } from "@/content/en";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Contact({ dict }: { dict: Dict }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <section id="contact" className="section tone-dark contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal as="h2" className="contact-title">
          <span id="contact-title">{dict.contact.title}</span>
        </Reveal>
        <Reveal as="p" className="section-intro" delay={0.1}>
          {dict.contact.text}
        </Reveal>
        <Reveal className="contact-lines" delay={0.15}>
          <div className="mail-row">
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <button className="btn btn-light" type="button" onClick={copy}>
              {copied ? dict.ui.copied : dict.ui.copy}
            </button>
            <span className="sr-only" role="status">
              {copied ? dict.ui.copied : ""}
            </span>
          </div>
          <a className="link-big" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            {dict.contact.linkedin} ↗
          </a>
        </Reveal>
        <p className="contact-where">{dict.contact.location}</p>
      </div>
    </section>
  );
}
