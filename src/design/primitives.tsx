"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ElementType } from "react";

const EASE = [0.7, 0, 0.2, 1] as const;

// A hairline that draws itself in from the left when it enters the viewport.
export function Rule({
  delay = 0,
  strong = false,
  className = "",
}: {
  delay?: number;
  strong?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`db-rule${strong ? " is-strong" : ""} ${className}`}
      initial={reduce ? false : { scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    />
  );
}

// Headline reveal: each word slides up from behind a clip edge.
export function Split({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  now = false,
  id,
}: {
  id?: string;
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  now?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const trigger = now
    ? { animate: { y: "0%", opacity: 1 } }
    : {
        whileInView: { y: "0%", opacity: 1 },
        viewport: { once: true, margin: "0px 0px -8% 0px" },
      };
  return (
    <Tag className={className} id={id}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="db-w">
            {now ? (
              <span
                className="db-wi is-now"
                style={{ ["--d" as string]: `${delay + i * 0.055}s` }}
              >
                {w}
              </span>
            ) : (
              <motion.span
                className="db-wi"
                initial={reduce ? false : { y: "118%", opacity: 0 }}
                {...trigger}
                transition={{
                  duration: 0.9,
                  ease: [0.2, 0.8, 0.2, 1],
                  delay: delay + i * 0.055,
                }}
              >
                {w}
              </motion.span>
            )}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

// Fades and lifts a block a little when it scrolls in.
export function Rise({
  children,
  delay = 0,
  className = "",
  now = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  /** Animate on load instead of when scrolled into view (for the hero, whatever the window height). */
  now?: boolean;
}) {
  const reduce = useReducedMotion();
  const trigger = now
    ? { animate: { opacity: 1, y: 0 } }
    : {
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "0px 0px -6% 0px" },
      };
  // Above the fold the entrance is a CSS animation: the text is in the page from the first byte and
  // never waits for the scripts, which keeps it out of the way of the largest contentful paint.
  if (now) {
    return (
      <div
        className={`${className} db-rise-now`}
        style={{ ["--d" as string]: `${delay}s` }}
      >
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      {...trigger}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="db-head">
      <Rule strong />
      <Split as="h2" id={`${id}-title`} text={title} className="db-h2" />
      {intro ? (
        <Rise className="db-head-intro" delay={0.15}>
          <p>{intro}</p>
        </Rise>
      ) : null}
    </header>
  );
}
