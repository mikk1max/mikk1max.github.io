"use client";

import { motion } from "motion/react";
import { Fragment, useMemo, useSyncExternalStore, type ElementType } from "react";

export const EASE = [0.2, 0.75, 0.15, 1] as const;

// The layout where scenes pin and drift. Phones, short windows and reduced motion get plain flowing scenes.
// The same query is used in d3.css, so CSS decides the layout and JS only adds motion on top.
export const PIN_Q = "(min-width: 820px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";

const subscribe = (q: string) => (cb: () => void) => {
  const m = window.matchMedia(q);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

// A media query read without an effect. False on the server, so the first paint is the plain layout.
export function useMedia(q: string) {
  const sub = useMemo(() => subscribe(q), [q]);
  return useSyncExternalStore(
    sub,
    () => window.matchMedia(q).matches,
    () => false,
  );
}

export const usePin = () => useMedia(PIN_Q);

// A line of display type whose words rise out of a mask, one after another.
export function Words({
  text,
  as = "h2",
  className,
  id,
  now = false,
  delay = 0,
  step = 0.055,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
  now?: boolean;
  delay?: number;
  step?: number;
}) {
  const Tag = as;
  const words = text.split(" ");
  const shown = { opacity: 1, y: "0%" };
  return (
    <Tag className={className} id={id}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="d3-w">
            <motion.span
              className="d3-wi d3-fx"
              initial={{ opacity: 0, y: "108%" }}
              {...(now ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: "0px 0px -12% 0px" } })}
              transition={{ duration: 0.9, ease: EASE, delay: delay + i * step }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

// A block that rises into place the first time it is seen. Every entrance carries the class d3-fx:
// with reduced motion d3.css pins it to its final state, so server and client render the same markup.
export function Rise({ children, className, delay = 0, as = "div" }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "p" | "li" }) {
  const M = motion[as];
  return (
    <M
      className={className ? `${className} d3-fx` : "d3-fx"}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

export function Arrow({ dir = "e" }: { dir?: "e" | "w" | "ne" | "s" }) {
  const d = { e: "M4 12h15M13 6l6 6-6 6", w: "M20 12H5M11 6l-6 6 6 6", ne: "M7 17 17 7M9 7h8v8", s: "M12 4v15M6 13l6 6 6-6" }[dir];
  return (
    <svg className="d3-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
