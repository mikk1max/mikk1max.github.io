"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { packages } from "@/content/packages";
import { site } from "@/content/site";
import { CopyEmail } from "./Hero";
import { Icon, Magnetic, SectionHead, Sr, Tile, useD2, useMedia } from "./ui";

// Start a project: four packages side by side; the chosen one opens wide with what it includes.
export function Packages() {
  const { dict } = useD2();
  const reduce = useReducedMotion();
  const k = dict.packages;
  const [sel, setSel] = useState(0);
  const desk = useMedia("(min-width: 1100px)");
  return (
    <section id="start" className="d2-section" aria-labelledby="start-title">
      <SectionHead id="start" title={k.title} intro={k.intro} />
      <Tile c={12} className="d2-packs-wrap is-plain" tone="plain">
        <ul className="d2-packs">
          {packages.map((pk, n) => {
            const t = k.items[pk.id];
            const on = sel === n;
            return (
              <li key={pk.id} className={`d2-pack${on ? " is-on" : ""}`} onPointerEnter={(e) => e.pointerType === "mouse" && desk && setSel(n)}>
                <button type="button" className="d2-pack-head" aria-expanded={desk ? on : undefined} aria-controls={`pack-${pk.id}`} onClick={() => setSel(n)} onFocus={() => setSel(n)}>
                  <span className="d2-pack-n" aria-hidden="true">
                    <Icon name={pk.id === "mobile" ? "phone" : pk.id === "team" ? "terminal" : pk.id === "webapp" ? "screens" : "browser"} size={20} />
                  </span>
                  <span className="d2-pack-name">{t.name}</span>
                  <span className="d2-pack-for">{t.for}</span>
                  <span className="d2-pack-plus" aria-hidden="true">
                    <Icon name="plus" size={18} />
                  </span>
                </button>
                <div id={`pack-${pk.id}`} className="d2-pack-body">
                  <motion.div
                    key={on ? "on" : "off"}
                    className="d2-pack-in"
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: reduce ? 0 : 0.15, type: "spring", stiffness: 300, damping: 30 } }}
                  >
                    <ul className="d2-pack-points">
                      {t.points.map((x) => (
                        <li key={x}>
                          <Icon name="check" size={16} />
                          {x}
                        </li>
                      ))}
                    </ul>
                    <div className="d2-pack-foot">
                      <p className="d2-pack-price">{pk.price ?? k.quote}</p>
                      <a className="d2-btn is-primary is-small" href={`mailto:${site.email}?subject=${encodeURIComponent(`${k.subject}: ${t.name}`)}`}>
                        {k.ask}
                        <Icon name="arrow" size={16} />
                        <Sr> ({t.name})</Sr>
                      </a>
                    </div>
                  </motion.div>
                </div>
              </li>
            );
          })}
        </ul>
      </Tile>
    </section>
  );
}

export function Contact() {
  const { dict } = useD2();
  const c = dict.contact;
  return (
    <section id="contact" className="d2-section d2-contact" aria-labelledby="contact-title">
      <div className="d2-board">
        <Tile c={8} t={6} className="d2-contact-main" tone="accent">
          <h2 id="contact-title" className="d2-h2">
            {c.title}
          </h2>
          <p className="d2-contact-text">{c.text}</p>
          <div className="d2-contact-mail">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmail />
          </div>
          <Magnetic>
            <a className="d2-btn is-onaccent" href={`mailto:${site.email}`}>
              {dict.hero.primary}
              <Icon name="arrow" size={18} />
            </a>
          </Magnetic>
        </Tile>
        <div className="d2-contact-side">
          <Tile c={4} t={3} i={1} className="d2-contact-link">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="d2-tile-label">{c.linkedin}</span>
              <span className="d2-contact-handle">{site.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\//, "").replace(/\/$/, "")}</span>
              <Icon name="out" size={22} className="d2-contact-arrow" />
            </a>
          </Tile>
          <Tile c={4} t={3} i={2} className="d2-contact-link">
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              <span className="d2-tile-label">GitHub</span>
              <span className="d2-contact-handle">{site.github.replace(/^https?:\/\/github\.com\//, "")}</span>
              <Icon name="out" size={22} className="d2-contact-arrow" />
            </a>
          </Tile>
          <Tile c={4} t={6} i={3} className="d2-contact-where" tone="sunk">
            <p>{c.location}</p>
          </Tile>
        </div>
      </div>
    </section>
  );
}
