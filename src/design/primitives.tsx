"use client";

import { animate, motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ElementType } from "react";
import { useMedia, useReduce } from "./hooks";

// One curve for every arrival on the page: a quick start and a long, soft landing.
export const EASE = [0.16, 1, 0.3, 1] as const;

// A hairline that draws itself in from the left when it enters the viewport.
export function Rule({ delay = 0, strong = false, className = "" }: { delay?: number; strong?: boolean; className?: string }) {
  const reduce = useReduce();
  return (
    <motion.span
      aria-hidden="true"
      className={`db-rule${strong ? " is-strong" : ""} ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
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
  const reduce = useReduce();
  const words = text.split(" ");
  const trigger = now ? { animate: { y: "0%" } } : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -8% 0px" } };
  return (
    <Tag className={className} id={id}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="db-w">
            <motion.span className="db-wi" initial={reduce ? false : { y: "112%" }} {...trigger} transition={{ duration: 0.95, ease: EASE, delay: delay + Math.min(i * 0.06, 0.6) }}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

// Fades and lifts a block a little when it scrolls in.
export function Rise({ children, delay = 0, className = "", as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const reduce = useReduce();
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

// The one heading pattern of the page: a strong rule, the title, and an optional intro on the right.
// `size` changes the scale only, never the structure: "xl" for the main acts, "s" for reference sections.
export function SectionHead({ id, title, intro, size = "m" }: { id: string; title: string; intro?: string; size?: "s" | "m" | "xl" }) {
  return (
    <header className={`db-head is-${size}`}>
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

// A primary button that leans toward the pointer when it comes close (fine pointers only).
export function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReduce();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 240, damping: 18, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 240, damping: 18, mass: 0.5 });
  const on = fine && !reduce;
  return (
    <div
      ref={ref}
      className={`db-magnet ${className}`}
      onPointerMove={(e) => {
        if (!on || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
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

// A real number that counts up once when it scrolls into view. The server renders the final value,
// so without JavaScript, with reduced motion or when it is already on screen, nothing moves.
export function Counter({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReduce();
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [shown, setShown] = useState(value);
  const armed = useRef(false);

  useEffect(() => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) {
      armed.current = true;
      // Off screen at mount: start from zero where nobody sees the change.
      setShown(0);
    }
  }, [reduce]);

  useEffect(() => {
    if (!seen || !armed.current) return;
    const a = animate(0, value, { duration: 1.4, ease: EASE, onUpdate: (v) => setShown(Math.round(v)) });
    return () => a.stop();
  }, [seen, value]);

  return (
    <span ref={ref} className={`db-count ${className}`}>
      <span aria-hidden="true" style={{ minWidth: `${String(value).length * 0.62}em` }}>
        {shown}
      </span>
      <span className="db-sr">{value}</span>
    </span>
  );
}
