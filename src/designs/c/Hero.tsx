"use client";

import { motion, useMotionValue, useScroll, useSpring, type MotionStyle } from "motion/react";
import { useEffect, useRef } from "react";
import type { Dict } from "@/content/en";
import { site } from "@/content/site";
import type { CStrings } from "./strings";
import { Magnetic, ThemedShot, useFine } from "./ui";

export function Hero({ dict, s, kbd, onPalette }: { dict: Dict; s: CStrings; kbd: string; onPalette: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFine();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 70, damping: 16, mass: 0.7 };
  const smx = useSpring(mx, spring);
  const smy = useSpring(my, spring);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ssy = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.6 });

  useEffect(() => {
    const el = ref.current;
    if (!fine || !el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    const leave = () => {
      mx.set(0);
      my.set(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [fine, mx, my]);

  const p = dict.projects.items;
  const style = { "--mx": smx, "--my": smy, "--sy": ssy } as unknown as MotionStyle;

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>{dict.hero.title}</h1>
          <p className="hero-context">{dict.hero.context}</p>
          <div className="hero-actions">
            <Magnetic>
              <a className="btn btn-fill" href={`mailto:${site.email}`}>
                {dict.hero.primary}
              </a>
            </Magnetic>
            <a className="btn btn-ghost" href="#work">
              {dict.hero.secondary}
            </a>
          </div>
          <p className="hero-status">
            <span className="dot" aria-hidden="true" />
            {dict.hero.status}
          </p>
          <button type="button" className="hero-hint" onClick={onPalette}>
            <kbd>{kbd}</kbd>
            <span>{s.paletteTitle}</span>
          </button>
        </div>
        <div className="scene-wrap">
          <motion.div className="scene" style={style}>
            <div className="dev dev-desk">
              <ThemedShot id="hourflow" device="desktop" alt={`${p.hourflow.name}: ${dict.ui.demoNote}`} sizes="(max-width: 900px) 90vw, 48vw" priority />
            </div>
            <div className="dev dev-tab">
              <ThemedShot id="frekwencjomat" device="tablet" alt={`${p.frekwencjomat.name}: ${dict.ui.demoNote}`} sizes="(max-width: 900px) 40vw, 18vw" priority />
            </div>
            <div className="dev dev-phone">
              <ThemedShot id="fitplan" device="phone" alt={`${p.fitplan.name}: ${dict.ui.demoNote}`} sizes="(max-width: 900px) 22vw, 10vw" priority />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
