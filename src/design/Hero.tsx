"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { flagship, site, stack, type Lang } from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
import { extra } from "./copy";
import { useMedia, useReduce } from "./hooks";
import { EASE, Magnetic, Rise, Split } from "./primitives";

const TURN = 5.5; // seconds per project on the hero stage

function Ticker() {
  const items = Object.values(stack).flat();
  const row = (hidden: boolean) => (
    <ul className="db-tick-row" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={`${t}-${i}`}>{t}</li>
      ))}
    </ul>
  );
  return (
    <div className="db-ticker">
      <div className="db-tick-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

// The flagship projects on a laptop and a phone, one after another. The phone shows the dark theme
// where the product has one. Pointer movement over the hero tilts the two devices apart a little.
function Stage({ dict, lang, px, py }: { dict: Dict; lang: Lang; px: MotionValue<number>; py: MotionValue<number> }) {
  const reduce = useReduce();
  const root = useRef<HTMLAnchorElement>(null);
  const visible = useInView(root, { margin: "0px 0px -10% 0px" });
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const id = flagship[i];
  const t = dict.work.items[id];
  const phoneTheme = shots[id].themes.includes("dark") ? "dark" : "light";
  const running = !reduce && !paused && !held && visible;

  // Fetch the next project's two screens ahead of time so the change never shows an empty frame.
  useEffect(() => {
    const n = flagship[(i + 1) % flagship.length];
    for (const src of [shotSrc(n, "desktop", "light"), shotSrc(n, "phone", shots[n].themes.includes("dark") ? "dark" : "light")]) {
      const img = new window.Image();
      img.src = src;
    }
  }, [i]);

  const lx = useTransform(px, (v) => v * -16);
  const ly = useTransform(py, (v) => v * -12);
  const phx = useTransform(px, (v) => v * 26);
  const phy = useTransform(py, (v) => v * 20);

  return (
    <div className="db-stage-wrap" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <a ref={root} className="db-stage" href={`#work-${id}`} aria-label={`${t.name}: ${dict.hero.secondary}`}>
        <motion.div className="db-stage-lap" style={{ x: lx, y: ly }} initial={reduce ? false : { opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}>
          <div className="db-lap">
            <div className="db-lap-screen">
              <AnimatePresence initial={false}>
                <motion.div
                  key={id}
                  className="db-slide"
                  initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.2 } }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  <Image src={shotSrc(id, "desktop", "light")} alt="" fill sizes="(min-width: 1000px) 40vw, 85vw" priority={i === 0} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="db-lap-base" />
          </div>
        </motion.div>
        <motion.div className="db-stage-phone" style={{ x: phx, y: phy }} initial={reduce ? false : { opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.55 }}>
          <div className="db-phone">
            <div className="db-phone-screen">
              <AnimatePresence initial={false}>
                <motion.div
                  key={id}
                  className="db-slide"
                  initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.6 } }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
                >
                  <Image src={shotSrc(id, "phone", phoneTheme)} alt="" fill sizes="(min-width: 1000px) 14vw, 30vw" priority={i === 0} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </a>

      <motion.div className="db-stage-cap" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }}>
        <p className="db-stage-text">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={id} className="db-stage-line" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }} transition={{ duration: 0.45, ease: EASE }}>
              <strong>{t.name}</strong>
              <span>{t.kicker}</span>
            </motion.span>
          </AnimatePresence>
        </p>
        <div className="db-stage-pager" role="group" aria-label={dict.work.title}>
          {flagship.map((f, k) => (
            <button key={f} type="button" className="db-seg" aria-pressed={k === i} aria-label={dict.work.items[f].name} onClick={() => setI(k)}>
              <i>{k === i ? <b key={i} className={running ? "" : "is-held"} style={{ animationDuration: `${TURN}s` }} onAnimationEnd={() => setI((x) => (x + 1) % flagship.length)} /> : null}</i>
            </button>
          ))}
          {!reduce ? (
            <button type="button" className="db-seg-play" aria-label={paused ? extra[lang].play : extra[lang].pause} onClick={() => setPaused((p) => !p)}>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
                {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
              </svg>
            </button>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}

export function Hero({ dict, lang }: { dict: Dict; lang: Lang }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReduce();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const px = useSpring(rx, { stiffness: 60, damping: 18, mass: 0.6 });
  const py = useSpring(ry, { stiffness: 60, damping: 18, mass: 0.6 });
  const tilt = fine && !reduce;
  return (
    <section
      className="db-hero"
      aria-labelledby="hero-title"
      onPointerMove={(e) => {
        if (!tilt) return;
        rx.set(e.clientX / window.innerWidth - 0.5);
        ry.set(e.clientY / window.innerHeight - 0.5);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <div className="db-hero-in">
        <div className="db-hero-copy">
          <Split as="h1" id="hero-title" text={dict.hero.title} className="db-h1" now delay={0.1} />
          <Rise delay={0.45} className="db-hero-context">
            <p>{dict.hero.context}</p>
          </Rise>
          <Rise delay={0.6} className="db-hero-actions">
            <Magnetic>
              <a className="db-btn" href={`mailto:${site.email}`}>
                {dict.hero.primary}
              </a>
            </Magnetic>
            <a className="db-link" href="#work">
              {dict.hero.secondary}
            </a>
            <p className="db-hero-status">{dict.hero.status}</p>
          </Rise>
        </div>
        <Stage dict={dict} lang={lang} px={px} py={py} />
      </div>
      <Ticker />
    </section>
  );
}
