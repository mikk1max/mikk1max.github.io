"use client";

import Image from "next/image";
import { animate, AnimatePresence, motion, useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { shots, shotSrc, type Device, type Theme } from "@/content/shots";
import { useReduce } from "@/design/hooks";
import "./showcase.css";

type Labels = Dict["ui"]["viewer"];

function Screen({ id, device, theme, screen, alt, priority }: { id: string; device: Device; theme: Theme; screen: number; alt: string; priority: boolean }) {
  const size = shots[id].size[device];
  if (!size) return null;
  const sizes = device === "desktop" ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 40vw, 20vw";
  return (
    <div className="sc-screen" style={{ aspectRatio: `${size[0]} / ${size[1]}` }}>
      <Image
        src={shotSrc(id, device, theme, screen)}
        alt={theme === "light" ? alt : ""}
        aria-hidden={theme === "light" ? undefined : true}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
      />
    </div>
  );
}

// A MacBook, an iPad and an iPhone showing the same screen of one project, in one theme.
function Cluster({ id, theme, screen, alt, priority }: { id: string; theme: Theme; screen: number; alt: string; priority: boolean }) {
  const has = shots[id].size;
  return (
    <div className={`sc-cluster sc-${theme}`}>
      {has.desktop ? (
        <div className="sc-mac">
          <div className="sc-lid">
            <Screen id={id} device="desktop" theme={theme} screen={screen} alt={alt} priority={priority} />
          </div>
          <div className="sc-base" />
        </div>
      ) : null}
      {has.tablet ? (
        <div className="sc-ipad">
          <Screen id={id} device="tablet" theme={theme} screen={screen} alt="" priority={priority} />
        </div>
      ) : null}
      {has.phone ? (
        <div className="sc-iphone">
          <Screen id={id} device="phone" theme={theme} screen={screen} alt="" priority={priority} />
        </div>
      ) : null}
    </div>
  );
}

// All three devices at once. A product with a dark mode gets a draggable divider: the left side
// shows its light theme and the right side its dark one. This belongs to the preview only, the
// site's own theme is untouched.
export function DeviceShowcase({ id, screen = 1, alt, labels, priority = false }: { id: string; screen?: number; alt: string; labels: Labels; priority?: boolean }) {
  const hasDark = shots[id].themes.includes("dark");
  const reduce = useReduce();
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { once: true, margin: "0px 0px -25% 0px" });
  const [pos, setPos] = useState<number | null>(null);
  const split = pos ?? (reduce ? 50 : 100);
  const drag = useRef(false);
  const touched = useRef(false);

  const set = useCallback((v: number) => setPos(Math.min(100, Math.max(0, v))), []);

  // The first time it is seen, the dark side wipes in so it is clear that the divider moves.
  useEffect(() => {
    if (!hasDark || !seen || reduce) return;
    const a = animate(100, 50, {
      duration: 1.6,
      delay: 0.25,
      ease: [0.65, 0, 0.25, 1],
      onUpdate: (v) => !touched.current && set(v),
      onComplete: () => !touched.current && set(50),
    });
    return () => a.stop();
  }, [hasDark, seen, reduce, set]);

  const fromPointer = (e: React.PointerEvent) => {
    const r = root.current?.getBoundingClientRect();
    if (r) set(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div
      ref={root}
      className={`sc${hasDark ? " is-compare" : ""}`}
      style={{ ["--split" as string]: `${split}%` }}
      onPointerDown={(e) => {
        if (!hasDark) return;
        touched.current = true;
        drag.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => drag.current && fromPointer(e)}
      onPointerUp={() => (drag.current = false)}
      onPointerCancel={() => (drag.current = false)}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={screen}
          className="sc-layers"
          initial={reduce ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <Cluster id={id} theme="light" screen={screen} alt={alt} priority={priority} />
          {hasDark ? (
            <div className="sc-darkside">
              <Cluster id={id} theme="dark" screen={screen} alt={alt} priority={false} />
            </div>
          ) : null}
        </motion.div>
      </AnimatePresence>
      {hasDark ? (
        <>
          <span className="sc-tag sc-tag-l" aria-hidden="true">
            {labels.light}
          </span>
          <span className="sc-tag sc-tag-r" aria-hidden="true">
            {labels.dark}
          </span>
          <div
            className="sc-handle"
            role="slider"
            tabIndex={0}
            aria-label={labels.compare}
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(split)}
            aria-valuetext={`${labels.light} ${Math.round(split)}%, ${labels.dark} ${Math.round(100 - split)}%`}
            onKeyDown={(e) => {
              const step = e.shiftKey ? 20 : 5;
              const next = e.key === "ArrowLeft" || e.key === "ArrowDown" ? split - step : e.key === "ArrowRight" || e.key === "ArrowUp" ? split + step : e.key === "Home" ? 0 : e.key === "End" ? 100 : null;
              if (next === null) return;
              e.preventDefault();
              touched.current = true;
              set(next);
            }}
          >
            <span className="sc-knob" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
              </svg>
            </span>
          </div>
        </>
      ) : null}
    </div>
  );
}
