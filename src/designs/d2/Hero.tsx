"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { heroShots, projectById, site } from "@/content/site";
import { Browser, Layer, Phone, Stage } from "./Devices";
import { Icon, Magnetic, SOFT, Sr, Tile, useD2 } from "./ui";

// The tools shown on the first screen: the ones the work leans on most.
const heroTools = ["React Native", "Expo", "React", "TypeScript", "Supabase", "Redux Toolkit", "Tailwind CSS", "PWA", "Firebase", "Node.js"];

export function CopyEmail({ className = "", label }: { className?: string; label?: boolean }) {
  const { dict } = useD2();
  const [copied, setCopied] = useState(false);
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
    window.setTimeout(() => setCopied(false), 2200);
  };
  return (
    <button type="button" className={`d2-copy ${className}`} onClick={copy} aria-label={label ? undefined : copied ? dict.ui.copied : dict.ui.copy}>
      <Icon name={copied ? "check" : "copy"} size={17} />
      {label ? <span>{copied ? dict.ui.copied : dict.ui.copy}</span> : null}
      <span className="d2-sr" role="status">
        {copied ? dict.ui.copied : ""}
      </span>
    </button>
  );
}

export function Hero({ onTool }: { onTool: (tool: string) => void }) {
  const { dict, s } = useD2();
  const reduce = useReducedMotion();
  const h = dict.hero;
  const job = dict.experience.items[0];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const phonesY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const deskY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40]);
  const main = projectById(heroShots.main);
  const words = h.title.split(" ");

  return (
    <section ref={ref} className="d2-hero d2-board" aria-labelledby="hero-title">
      <Tile c={7} t={6} className="d2-intro" i={0}>
        <h1 id="hero-title" className="d2-h1">
          {words.map((w, k) => (
            <span key={k}>
              <span className="d2-w">
                <motion.span className="d2-wi" initial={reduce ? false : { y: "105%" }} animate={{ y: "0%" }} transition={{ ...SOFT, delay: 0.1 + k * 0.05 }}>
                  {w}
                </motion.span>
              </span>
              {k < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <div className="d2-intro-foot">
          <p className="d2-intro-text">{h.context}</p>
          <div className="d2-intro-actions">
            <Magnetic>
              <a className="d2-btn is-primary" href={`mailto:${site.email}`}>
                {h.primary}
                <Icon name="arrow" size={18} />
              </a>
            </Magnetic>
            <a className="d2-btn is-quiet" href="#work">
              {h.secondary}
            </a>
          </div>
        </div>
      </Tile>

      <Tile c={5} t={6} r={2} className="d2-hero-shots" i={1} tone="sunk">
        <Stage className="d2-hero-stage" tilt={4}>
          <motion.div className="d2-hero-desk" style={{ y: deskY }}>
            <Layer depth={0.5}>
              <Browser id={main.id} url={main.url} alt={h.alt.main} priority sizes="(max-width: 720px) 120vw, 40vw" />
            </Layer>
          </motion.div>
          <motion.div className="d2-hero-phones" style={{ y: phonesY }}>
            {heroShots.phones.map((id, k) => (
              <Layer key={id} depth={1.1 + k * 0.35} className={`d2-hero-phone is-${k}`}>
                <Phone id={id} alt={[h.alt.a, h.alt.b, h.alt.c][k]} priority sizes="(max-width: 720px) 34vw, 12vw" />
              </Layer>
            ))}
          </motion.div>
        </Stage>
      </Tile>

      <Tile c={3} t={3} className="d2-now" i={2}>
        <p className="d2-tile-label">{s.currently}</p>
        <p className="d2-now-role">
          {job.role}
          <span> · {job.org}</span>
        </p>
        <p className="d2-now-status">
          <i aria-hidden="true" />
          {h.status}
        </p>
      </Tile>

      <Tile c={4} t={3} className="d2-hero-cta" i={3} tone="accent">
        <p className="d2-tile-label">{dict.contact.email}</p>
        <a className="d2-hero-mail" href={`mailto:${site.email}`}>
          {site.email}
          <Sr> ({dict.hero.primary})</Sr>
        </a>
        <div className="d2-hero-cta-row">
          <CopyEmail label />
          <a className="d2-hero-in" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            {dict.contact.linkedin}
            <Icon name="out" size={16} />
          </a>
        </div>
      </Tile>
      <Tile c={12} t={6} className="d2-hero-tools" i={4}>
        <p className="d2-tile-label">
          <a href="#tools">{dict.stack.title}</a>
        </p>
        <ul className="d2-hero-tool-list">
          {heroTools.map((t) => (
            <li key={t}>
              <button type="button" onClick={() => onTool(t)}>
                {t}
                <Icon name="arrow" size={15} />
              </button>
            </li>
          ))}
        </ul>
      </Tile>
    </section>
  );
}
