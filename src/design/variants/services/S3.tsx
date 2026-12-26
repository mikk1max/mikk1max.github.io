"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { shots, shotSrc, type Device } from "@/content/shots";
import { SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { serviceTech, techName } from "./data";
import { EASE, Proof, projectName, useDialog } from "./shared";
import { strings } from "./strings";

// One real screen per service. Phones for mobile, a browser view for the rest.
const figures: { device: Device; ids: string[]; screen: number }[] = [
  { device: "phone", ids: ["frekwencjomat", "hourflow"], screen: 1 },
  { device: "desktop", ids: ["genichesk"], screen: 2 },
  { device: "desktop", ids: ["fitplan"], screen: 1 },
  { device: "desktop", ids: ["bilozerka"], screen: 3 },
];

// The screenshot in the site's own theme: a product with a dark mode shows it on the dark page.
function Shot({ id, device, screen, alt }: { id: string; device: Device; screen: number; alt: string }) {
  const size = shots[id].size[device]!;
  const dark = shots[id].themes.includes("dark");
  const sizes = device === "desktop" ? "(max-width: 900px) 100vw, 55vw" : "(max-width: 900px) 45vw, 18vw";
  return (
    <div className={`sv3-screen is-${device}`} style={{ aspectRatio: `${size[0]} / ${size[1]}` }}>
      <Image className={dark ? "sv3-light" : undefined} src={shotSrc(id, device, "light", screen)} alt={alt} fill sizes={sizes} loading="lazy" />
      {dark ? <Image className="sv3-dark" src={shotSrc(id, device, "dark", screen)} alt="" aria-hidden fill sizes={sizes} loading="lazy" /> : null}
    </div>
  );
}

function Chapter({ k, onSeen, children }: { k: number; onSeen: (k: number) => void; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { margin: "-35% 0px -55% 0px" });
  useEffect(() => {
    if (seen) onSeen(k);
  }, [seen, k, onSeen]);
  return (
    <article ref={ref} id={`sv3-ch-${k}`} className="sv3-ch" aria-labelledby={`sv3-h-${k}`}>
      {children}
    </article>
  );
}

// "Proof": the four services as chapters you scroll through, each opening on a real screen of a
// project built that way. A sticky index on the left follows along and jumps between them.
export function S3({ dict, lang }: VariantProps) {
  const t = strings[lang];
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { open, node } = useDialog(dict);
  const items = dict.services.items;

  return (
    <section id="services" className="db-section sv3" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} />
      <div className="sv3-wrap">
        <nav className="sv3-index" aria-label={dict.services.title}>
          <ol>
            {items.map((s, k) => (
              <li key={s.name}>
                <a
                  href={`#sv3-ch-${k}`}
                  className="sv3-jump"
                  aria-current={k === active ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(`sv3-ch-${k}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                  }}
                >
                  {k === active ? <motion.i layoutId="sv3-dot" className="sv3-dot" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 36 }} /> : null}
                  {s.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="sv3-chapters">
          {items.map((s, k) => {
            const f = figures[k];
            return (
              <Chapter key={s.name} k={k} onSeen={setActive}>
                <motion.figure
                  className={`sv3-fig is-${f.device}`}
                  initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0.4 }}
                  whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  {f.ids.map((id) => (
                    <Shot key={id} id={id} device={f.device} screen={f.screen} alt={projectName(dict, id)} />
                  ))}
                  <figcaption>{f.ids.map((id) => projectName(dict, id)).join(", ")}</figcaption>
                </motion.figure>
                <div className="sv3-copy">
                  <h3 id={`sv3-h-${k}`} className="db-h3 sv3-name">
                    {s.name}
                  </h3>
                  <p className="sv3-text">{s.text}</p>
                  <div className="sv3-tech">
                    <h4>{t.tech}</h4>
                    <ul>
                      {serviceTech[k].map((x) => (
                        <li key={x}>{techName(x, lang)}</li>
                      ))}
                    </ul>
                  </div>
                  <Proof k={k} dict={dict} label={t.inPractice} open={open} />
                </div>
              </Chapter>
            );
          })}
        </div>
      </div>
      {node}
    </section>
  );
}
