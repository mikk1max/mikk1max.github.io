"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { shots, shotSrc, type Device, type Theme } from "@/content/shots";
import { useMedia } from "./ui";

type ShotProps = { id: string; theme?: Theme; screen?: number; alt?: string; sizes?: string; priority?: boolean; className?: string; style?: CSSProperties };

function Shot({ id, device, theme = "light", screen = 1, alt = "", sizes, priority }: ShotProps & { device: Device }) {
  const size = shots[id]?.size[device];
  if (!size) return null;
  return (
    <span className="d2-shot" style={{ aspectRatio: `${size[0]} / ${size[1]}` }}>
      <Image
        src={shotSrc(id, device, theme, screen)}
        alt={alt}
        fill
        sizes={sizes ?? (device === "desktop" ? "(max-width: 720px) 100vw, 50vw" : "(max-width: 720px) 45vw, 18vw")}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        draggable={false}
      />
    </span>
  );
}

// A phone with a thin bezel: the screen is the picture.
export function Phone(p: ShotProps) {
  return (
    <span className={`d2-phone ${p.className ?? ""}`} style={p.style}>
      <span className="d2-frame">
        <Shot {...p} device="phone" />
      </span>
    </span>
  );
}

export function Tablet(p: ShotProps) {
  return (
    <span className={`d2-tablet ${p.className ?? ""}`} style={p.style}>
      <span className="d2-frame">
        <Shot {...p} device="tablet" />
      </span>
    </span>
  );
}

// A browser window with the real host name in its address bar.
export function Browser(p: ShotProps & { url?: string }) {
  let host = "";
  try {
    host = p.url ? new URL(p.url).host : "";
  } catch {}
  return (
    <span className={`d2-browser ${p.className ?? ""}`} style={p.style}>
      <span className="d2-frame">
        <span className="d2-browser-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          {host ? <span className="d2-browser-url">{host}</span> : null}
        </span>
        <Shot {...p} device="desktop" />
      </span>
    </span>
  );
}

// Pointer position over a panel, -0.5 to 0.5 on both axes, sprung. Devices inside read it to
// shift by their own depth, so the group tilts and separates like layers.
type Lean = { x: MotionValue<number>; y: MotionValue<number> };
const LeanCtx = createContext<Lean | null>(null);

export function Stage({ children, className = "", tilt = 5, label }: { children: ReactNode; className?: string; tilt?: number; label?: string }) {
  const reduce = useReducedMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.6 });
  const y = useSpring(my, { stiffness: 120, damping: 18, mass: 0.6 });
  const rotateY = useTransform(x, [-0.5, 0.5], [-tilt, tilt]);
  const rotateX = useTransform(y, [-0.5, 0.5], [tilt * 0.7, -tilt * 0.7]);
  const on = fine && !reduce;
  return (
    <LeanCtx.Provider value={{ x, y }}>
      <div
        className={`d2-stage ${className}`}
        role={label ? "img" : undefined}
        aria-label={label}
        onPointerMove={(e) => {
          if (!on || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        <motion.div className="d2-stage-in" style={on ? { rotateX, rotateY } : undefined}>
          {children}
        </motion.div>
      </div>
    </LeanCtx.Provider>
  );
}

// A device placed on a stage; `depth` decides how far it travels with the pointer.
export function Layer({ depth = 1, className = "", style, children }: { depth?: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  const lean = useContext(LeanCtx);
  const zero = useMotionValue(0);
  const x = useTransform(lean?.x ?? zero, (v) => v * depth * 26);
  const y = useTransform(lean?.y ?? zero, (v) => v * depth * 20);
  return (
    <motion.div className={`d2-layer ${className}`} style={{ x, y, ...style }}>
      {children}
    </motion.div>
  );
}

type CompareLabels = { compare: string; light: string; dark: string };

// Light and dark side by side on one picture: a divider the visitor drags. It sweeps in once,
// the first time it is seen, so it is clear that it moves.
export function Compare({ on, labels, render, className = "" }: { on: boolean; labels: CompareLabels; render: (theme: Theme) => ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { once: true, margin: "0px 0px -30% 0px" });
  const [pos, setPos] = useState<number | null>(null);
  const split = pos ?? (reduce ? 50 : 100);
  const drag = useRef(false);
  const touched = useRef(false);
  const set = useCallback((v: number) => setPos(Math.min(100, Math.max(0, v))), []);

  useEffect(() => {
    if (!on || !seen || reduce) return;
    const a = animate(100, 52, {
      duration: 1.5,
      delay: 0.3,
      ease: [0.65, 0, 0.25, 1],
      onUpdate: (v) => !touched.current && set(v),
    });
    return () => a.stop();
  }, [on, seen, reduce, set]);

  if (!on) return <div className={`d2-compare ${className}`}>{render("light")}</div>;

  const fromPointer = (e: React.PointerEvent) => {
    const r = root.current?.getBoundingClientRect();
    if (r) set(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div
      ref={root}
      className={`d2-compare is-on ${className}`}
      style={{ ["--split" as string]: `${split}%` }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("a,button")) return;
        touched.current = true;
        drag.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => drag.current && fromPointer(e)}
      onPointerUp={() => (drag.current = false)}
      onPointerCancel={() => (drag.current = false)}
    >
      <div className="d2-compare-light">{render("light")}</div>
      <div className="d2-compare-dark" aria-hidden="true">
        {render("dark")}
      </div>
      <span className="d2-compare-tag is-l" aria-hidden="true">
        {labels.light}
      </span>
      <span className="d2-compare-tag is-r" aria-hidden="true">
        {labels.dark}
      </span>
      <div
        className="d2-compare-handle"
        role="slider"
        tabIndex={0}
        aria-label={labels.compare}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        aria-valuetext={`${labels.light} ${Math.round(split)}%, ${labels.dark} ${Math.round(100 - split)}%`}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 20 : 5;
          const k = e.key;
          const next = k === "ArrowLeft" || k === "ArrowDown" ? split - step : k === "ArrowRight" || k === "ArrowUp" ? split + step : k === "Home" ? 0 : k === "End" ? 100 : null;
          if (next === null) return;
          e.preventDefault();
          touched.current = true;
          set(next);
        }}
      >
        <span className="d2-compare-knob" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  );
}
