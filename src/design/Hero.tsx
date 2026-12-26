"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useRef } from "react";
import type { Dict } from "@/content/en";
import { site, stack } from "@/content/site";
import { useMedia } from "./hooks";
import { Rise, Rule, Split } from "./primitives";

// A button that leans toward the pointer when it comes close (fine pointers only).
function Magnetic({ children }: { children: React.ReactNode }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), {
    stiffness: 220,
    damping: 18,
    mass: 0.5,
  });
  const y = useSpring(useMotionValue(0), {
    stiffness: 220,
    damping: 18,
    mass: 0.5,
  });
  const on = fine && !reduce;
  return (
    <div
      ref={ref}
      className="db-magnet"
      onPointerMove={(e) => {
        if (!on || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div style={{ x, y }}>{children}</motion.div>
    </div>
  );
}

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

export function Hero({ dict }: { dict: Dict }) {
  return (
    <section className="db-hero" aria-labelledby="hero-title">
      <Rule strong />
      <Split
        as="h1"
        id="hero-title"
        text={dict.hero.title}
        className="db-h1"
        now
        delay={0.15}
      />
      <div className="db-hero-foot">
        <Rise delay={0.5} className="db-hero-context">
          <p>
            {dict.hero.context.split("Iterators").flatMap((part, i, arr) =>
              i < arr.length - 1
                ? [
                    part,
                    <a
                      key={i}
                      className="db-inline-link"
                      href="https://www.iteratorshq.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Iterators
                    </a>,
                  ]
                : [part],
            )}
          </p>
          <p className="db-status-line">{dict.hero.status}</p>
        </Rise>
        {site.photo ? (
          <Rise delay={0.8} className="db-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.photo} alt="" width={1024} height={1024} />
          </Rise>
        ) : null}
        <Rise delay={0.65} className="db-hero-actions">
          <Magnetic>
            <a className="db-btn" href={`mailto:${site.email}`}>
              {dict.hero.primary}
            </a>
          </Magnetic>
          <a className="db-link" href="#work">
            {dict.hero.secondary}
          </a>
        </Rise>
      </div>
      <Ticker />
    </section>
  );
}
