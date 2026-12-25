"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Dict } from "@/content/en";
import type { Lang, ProjectStatus } from "@/content/site";
import { strings, type Strings } from "./strings";

type Ctx = { lang: Lang; dict: Dict; s: Strings };
const C = createContext<Ctx | null>(null);

export function D2Provider({ lang, dict, children }: { lang: Lang; dict: Dict; children: ReactNode }) {
  return <C.Provider value={{ lang, dict, s: strings[lang] }}>{children}</C.Provider>;
}

export function useD2() {
  const v = useContext(C);
  if (!v) throw new Error("D2 context missing");
  return v;
}

// Tracks a media query after mount (false on the server, so the first paint is the safe layout).
export function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export const SPRING = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const;
export const SOFT = { type: "spring", stiffness: 140, damping: 22, mass: 1 } as const;

type Span = { c?: number; t?: number; r?: number };

const tags = { div: motion.div, article: motion.article, li: motion.li, section: motion.section, aside: motion.aside };
type Tag = keyof typeof tags;

// One object on the board. It rises into place when scrolled to and keeps a faint surface
// highlight under the pointer. `c` is the span on the 12-column board, `t` on the 6-column one.
export function Tile({
  as = "div",
  c = 12,
  t,
  r,
  i = 0,
  className = "",
  children,
  style,
  id,
  labelledBy,
  tone,
}: Span & {
  as?: Tag;
  i?: number;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
  id?: string;
  labelledBy?: string;
  tone?: "accent" | "sunk" | "ink" | "plain";
}) {
  const reduce = useReducedMotion();
  const MotionTag = tags[as] as typeof motion.div;
  const ref = useRef<HTMLDivElement>(null);
  return (
    <MotionTag
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={`d2-tile${tone ? ` is-${tone}` : ""} ${className}`}
      style={{ ["--c" as string]: c, ["--t" as string]: t ?? Math.min(6, c), ["--r" as string]: r ?? 1, ...style }}
      initial={reduce ? false : { opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ ...SOFT, delay: Math.min(i, 6) * 0.06 }}
      onPointerMove={(e: React.PointerEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el || e.pointerType !== "mouse") return;
        const b = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - b.left}px`);
        el.style.setProperty("--my", `${e.clientY - b.top}px`);
      }}
    >
      {children}
    </MotionTag>
  );
}

// A control that leans toward the pointer when it comes close (fine pointers only).
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 240, damping: 16, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 240, damping: 16, mass: 0.5 });
  const on = fine && !reduce;
  return (
    <span
      ref={ref}
      className={`d2-magnet ${className}`}
      onPointerMove={(e) => {
        if (!on || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.span className="d2-magnet-in" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}

export function SectionHead({ id, title, intro, aside }: { id: string; title: string; intro?: string; aside?: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <header className="d2-head">
      <motion.h2
        id={`${id}-title`}
        className="d2-h2"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={SOFT}
      >
        {title}
      </motion.h2>
      {intro || aside ? (
        <motion.div
          className="d2-head-side"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ ...SOFT, delay: 0.08 }}
        >
          {intro ? <p className="d2-head-intro">{intro}</p> : null}
          {aside}
        </motion.div>
      ) : null}
    </header>
  );
}

export function Status({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span className="d2-status" data-status={status}>
      <i aria-hidden="true" />
      {label}
    </span>
  );
}

export function Sr({ children }: { children: ReactNode }) {
  return <span className="d2-sr">{children}</span>;
}

type IconName =
  | "arrow"
  | "out"
  | "copy"
  | "check"
  | "plus"
  | "left"
  | "right"
  | "screens"
  | "mail"
  | "phone"
  | "browser"
  | "terminal"
  | "doc"
  | "close"
  | "folder"
  | "file"
  | "wifi"
  | "wifiOff"
  | "clock"
  | "menu"
  | "sort";

const paths: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  out: <path d="M8 16 16 8M9 8h7v7" />,
  copy: (
    <>
      <rect x="8" y="8" width="11" height="11" rx="2.5" />
      <path d="M5 15V7a2 2 0 0 1 2-2h8" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4L19 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  left: <path d="M15 5l-7 7 7 7" />,
  right: <path d="M9 5l7 7-7 7" />,
  screens: (
    <>
      <rect x="3" y="5" width="13" height="10" rx="2" />
      <rect x="15" y="9" width="6" height="11" rx="1.6" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.6" />
      <path d="M11 18.5h2" />
    </>
  ),
  browser: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M2.5 9h19" />
    </>
  ),
  terminal: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m7 10 3 2.5L7 15M12.5 15H17" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  file: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
    </>
  ),
  wifi: <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 15.8a5 5 0 0 1 6.8 0M12 19.5h.01" />,
  wifiOff: <path d="M3 3l18 18M8.6 15.8a5 5 0 0 1 6.8 0M12 19.5h.01M5.5 12.5a9.5 9.5 0 0 1 4-2.3M2.5 9a14 14 0 0 1 4.2-2.6M14.5 10.2a9.5 9.5 0 0 1 4 2.3M11 5.1a14 14 0 0 1 10.5 3.9" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  menu: <path d="M4 8h16M4 16h16" />,
  sort: <path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4" />,
};

export function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={`d2-icon ${className}`}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
