"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { credentials } from "@/content/credentials";
import { Arrow, Rise, Words, usePin } from "./fx";

// Pixel sizes of the scans in public/credentials, so every image reserves its box before it loads.
const dims: Record<string, [number, number]> = {
  "/credentials/award-komora.webp": [990, 1400],
  "/credentials/goit.webp": [1016, 1400],
  "/credentials/google-ai.webp": [1164, 928],
  "/credentials/it-elit.webp": [1122, 800],
  "/credentials/lut-diploma.webp": [1400, 1017],
  "/credentials/nawa-b2.webp": [991, 1400],
  "/credentials/princeton-b2.webp": [990, 1400],
  "/credentials/pub-auth.webp": [875, 1241],
};

function Scan({ src, sizes, className }: { src: string; sizes: string; className?: string }) {
  const [w, h] = dims[src] ?? [1000, 1400];
  return (
    <span className={`d3-scan${className ? ` ${className}` : ""}`} style={{ ["--ar" as string]: `${w} / ${h}` }}>
      <Image src={src} alt="" width={w} height={h} sizes={sizes} loading="lazy" />
    </span>
  );
}

function DocLinks({ id, name, dict, onFocus }: { id: string; name: string; dict: Dict; onFocus?: (e: React.FocusEvent<HTMLElement>) => void }) {
  const c = credentials[id];
  if (!c || (!c.pdf && !c.online)) return null;
  return (
    <p className="d3-doc-links">
      {c.pdf ? (
        <a className="d3-link" href={c.pdf} target="_blank" rel="noopener noreferrer" onFocus={onFocus}>
          {dict.ui.viewer.pdf}
          <Arrow dir="ne" />
          <span className="d3-sr"> ({name})</span>
        </a>
      ) : null}
      {c.online ? (
        <a className="d3-link" href={c.online} target="_blank" rel="noopener noreferrer" onFocus={onFocus}>
          {dict.ui.viewer.online}
          <Arrow dir="ne" />
          <span className="d3-sr"> ({name})</span>
        </a>
      ) : null}
    </p>
  );
}

type Cert = Dict["education"]["certificates"]["items"][number];

// The certificates as a slow reel of the real scans. On wide screens the reel holds still and slides
// sideways while you scroll; a focused link scrolls its document into view. Elsewhere it is a list.
function Reel({ items, dict, titleId }: { items: readonly Cert[]; dict: Dict; titleId: string }) {
  const pin = usePin();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [run, setRun] = useState(0);
  const dist = useMotionValue(0);
  const { scrollYProgress: p } = useScroll({ target: root, offset: ["start start", "end end"] });
  const x = useTransform(() => -dist.get() * p.get());

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const d = Math.max(0, el.scrollWidth - window.innerWidth);
      dist.set(d);
      setRun(d);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [dist]);

  const reveal = (e: React.FocusEvent<HTMLElement>) => {
    const box = root.current;
    const item = e.currentTarget.closest("li");
    const d = dist.get();
    if (!pin || !box || !item || !d) return;
    const want = Math.min(d, Math.max(0, item.offsetLeft - (window.innerWidth - item.offsetWidth) / 2));
    const top = box.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + want, behavior: "instant" });
  };

  return (
    <div ref={root} className="d3-reel" style={pin && run ? { height: `calc(100vh + ${run}px)` } : undefined}>
      <div className="d3-reel-stage">
        <motion.ol ref={track} className="d3-reel-track" aria-labelledby={titleId} style={pin ? { x } : undefined}>
          {items.map((c) => {
            const doc = credentials[c.id];
            return (
              <li key={c.id} className="d3-doc">
                {doc?.image ? <Scan src={doc.image} sizes="(min-width: 820px) 40vw, 38vw" /> : null}
                <div className="d3-doc-cap">
                  <p className="d3-doc-when">{c.when}</p>
                  <h4 className="d3-doc-name">{c.name}</h4>
                  <p className="d3-doc-detail">{c.detail}</p>
                  <DocLinks id={c.id} name={c.name} dict={dict} onFocus={reveal} />
                </div>
              </li>
            );
          })}
        </motion.ol>
      </div>
    </div>
  );
}

export function Education({ dict }: { dict: Dict }) {
  const e = dict.education;
  const l = dict.languages;
  return (
    <section id="d3-education" className="d3-edu" aria-labelledby="d3-edu-title">
      <header className="d3-head">
        <Words id="d3-edu-title" className="d3-h2" text={e.title} />
      </header>

      <div className="d3-block">
        <h3 className="d3-h3" id="d3-uni-title">
          {e.universities.title}
        </h3>
        <ol className="d3-unis" aria-labelledby="d3-uni-title">
          {e.universities.items.map((u) => {
            const doc = credentials[u.id];
            const moved = "moved" in u ? u.moved : undefined;
            return (
              <Rise as="li" key={u.id} className="d3-uni">
                <p className="d3-uni-when">{u.when}</p>
                <div className="d3-uni-main">
                  <h4 className="d3-uni-name">{u.name}</h4>
                  <p className="d3-uni-detail">{u.detail}</p>
                  {moved ? <p className="d3-uni-moved">{moved}</p> : null}
                  <DocLinks id={u.id} name={u.name} dict={dict} />
                </div>
                {doc?.image ? <Scan src={doc.image} sizes="12rem" className="is-thumb" /> : null}
              </Rise>
            );
          })}
        </ol>
      </div>

      <div className="d3-block d3-block-reel">
        <h3 className="d3-h3" id="d3-cert-title">
          {e.certificates.title}
        </h3>
      </div>
      <Reel items={e.certificates.items} dict={dict} titleId="d3-cert-title" />

      <div className="d3-block">
        <h3 className="d3-h3" id="d3-lang-title">
          {l.title}
        </h3>
        <ul className="d3-langlist" aria-labelledby="d3-lang-title">
          {l.items.map((x) => (
            <li key={x.name}>
              <p className="d3-langlist-name">{x.name}</p>
              <p className="d3-langlist-level">{x.level}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Awards({ dict }: { dict: Dict }) {
  const r = dict.awards;
  return (
    <section id="d3-awards" className="d3-awards" aria-labelledby="d3-awards-title">
      <header className="d3-head">
        <Words id="d3-awards-title" className="d3-h2" text={r.title} />
      </header>
      <ul className="d3-award-list">
        {r.items.map((x, k) => {
          const doc = credentials[x.id];
          return (
            <Rise as="li" key={x.id} className="d3-award" delay={k * 0.1}>
              {doc?.image ? <Scan src={doc.image} sizes="(min-width: 820px) 30vw, 80vw" /> : null}
              <div className="d3-award-cap">
                <p className="d3-doc-when">
                  {x.kind}, {x.when}
                </p>
                <h3 className="d3-award-name">{x.name}</h3>
                <p className="d3-doc-detail">{x.detail}</p>
                <DocLinks id={x.id} name={x.name} dict={dict} />
              </div>
            </Rise>
          );
        })}
      </ul>
    </section>
  );
}
