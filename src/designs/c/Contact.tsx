"use client";

import type { Dict } from "@/content/en";
import { site } from "@/content/site";
import type { CStrings } from "./strings";
import { Magnetic, Pop } from "./ui";

export function Contact({
  dict,
  copied,
  onCopy,
}: {
  dict: Dict;
  copied: boolean;
  onCopy: () => void;
}) {
  const c = dict.contact;
  return (
    <section
      className="sec sec-contact"
      id="contact"
      aria-labelledby="contact-h"
    >
      <div className="wrap">
        <Pop className="cta">
          <div>
            <h2 id="contact-h">{c.title}</h2>
            <p className="cta-text">{c.text}</p>
          </div>
          <div className="cta-side">
            <p className="cta-mail mono">{site.email}</p>
            <div className="hero-actions">
              <Magnetic>
                <a className="btn btn-fill" href={`mailto:${site.email}`}>
                  {c.email}
                </a>
              </Magnetic>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onCopy}
                aria-live="polite"
              >
                {copied ? dict.ui.copied : dict.ui.copy}
              </button>
              <a
                className="btn btn-ghost"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.linkedin}
              </a>
            </div>
            <p className="cta-loc">{c.location}</p>
          </div>
        </Pop>
      </div>
    </section>
  );
}

export function Footer({ dict, s }: { dict: Dict; s: CStrings }) {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>{dict.footer.rights}</p>
        <p>{s.built}</p>
        <p className="foot-links">
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="#top">{dict.footer.top}</a>
        </p>
      </div>
    </footer>
  );
}
