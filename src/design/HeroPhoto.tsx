"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Rise } from "./primitives";

// The cut-out portrait. It reports two things to the stylesheet as CSS variables, so every treatment
// is plain CSS: --sc is the scroll position of the portrait (-1 entering, 1 leaving) and
// --mx / --my are the pointer position across the window (-1 to 1, smoothed).
const RATIO = 954 / 600; // height / width of the cut-out

type Box = { left: number; top: number; right: number; bottom: number };

// The portrait is made as large as the empty space allows: the widest size whose box does not touch
// the headline words, the intro, the status line or the buttons.
function fit(root: HTMLElement): number | null {
  const hero = root.closest<HTMLElement>(".db-hero");
  const foot = hero?.querySelector<HTMLElement>(".db-hero-foot");
  const ticker = hero?.querySelector<HTMLElement>(".db-ticker");
  if (!hero || !foot || !ticker) return null;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const gap = rem * 0.6;
  const f = foot.getBoundingClientRect();
  const stand = ticker.getBoundingClientRect().top + rem * 1.5; // the cut edge hides behind the ticker
  const boxes: Box[] = [];
  const add = (r: DOMRect) =>
    boxes.push({
      left: r.left - gap,
      right: r.right + gap,
      top: r.top - gap,
      bottom: r.bottom + gap,
    });
  hero
    .querySelectorAll(".db-h1 .db-w")
    .forEach((el) => add(el.getBoundingClientRect()));
  hero
    .querySelectorAll(
      ".db-hero-context p, .db-hero-actions .db-btn, .db-hero-actions .db-link",
    )
    .forEach((el) => {
      if (el.tagName === "P") {
        const range = document.createRange();
        range.selectNodeContents(el);
        Array.from(range.getClientRects()).forEach(add);
      } else add(el.getBoundingClientRect());
    });
  const clash = (w: number) => {
    const r = {
      left: f.right - w,
      right: f.right + 8,
      top: stand - w * RATIO,
      bottom: stand,
    };
    return boxes.some(
      (b) =>
        r.left < b.right &&
        r.right > b.left &&
        r.top < b.bottom &&
        r.bottom > b.top,
    );
  };
  let lo = rem * 6;
  // never wider than half the content or 30rem
  let hi = Math.min(rem * 30, f.width * 0.5);
  if (clash(lo)) return null;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (clash(mid)) hi = mid;
    else lo = mid;
  }
  return Math.floor(lo);
}

export function HeroPhoto({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [sized, setSized] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const sc = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-1, 1]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mx = useSpring(x, { stiffness: 70, damping: 18 });
  const my = useSpring(y, { stiffness: 70, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  // Measure once the headline has settled, and again whenever the layout changes.
  useEffect(() => {
    const el = ref.current;
    const wrap = el?.closest<HTMLElement>(".db-hero-photo");
    if (!el || !wrap) return;
    let timer = 0;
    let retries = 0;
    const run = () => {
      const w = fit(el);
      if (w === null) {
        wrap.style.setProperty("--fit", "0");
        setSized(false);
        // there may simply be no room yet while the page is still settling: look again a few times
        if (retries++ < 4) later(800);
      } else {
        retries = 0;
        wrap.style.setProperty("--pw", `${w}px`);
        wrap.style.setProperty("--fit", "1");
        setSized(true);
      }
    };
    const later = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(run, ms);
    };
    later(1700);
    const settle = window.setTimeout(run, 3600); // once more, in case the first pass ran on a busy page
    const onResize = () => later(150);
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(document.documentElement);
    document.fonts?.ready.then(() => later(300));
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(settle);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, []);

  return (
    <Rise now delay={0.8} className="db-hero-photo">
      <motion.div
        ref={ref}
        className={`hp${sized ? " is-sized" : ""}`}
        style={
          { "--sc": sc, "--mx": mx, "--my": my } as Record<string, unknown>
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hp-img" src={src} alt="" width={600} height={954} />
      </motion.div>
    </Rise>
  );
}
