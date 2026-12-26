"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import { Rise } from "./primitives";

// The cut-out portrait. It reports two things to the stylesheet as CSS variables, so every treatment
// is plain CSS: --sc is the scroll position of the portrait (-1 entering, 1 leaving) and
// --mx / --my are the pointer position across the window (-1 to 1, smoothed).
export function HeroPhoto({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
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

  return (
    <Rise delay={0.8} className="db-hero-photo">
      <motion.div
        ref={ref}
        className="hp"
        style={
          { "--sc": sc, "--mx": mx, "--my": my } as Record<string, unknown>
        }
      >
        <span className="hp-back" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hp-img" src={src} alt="" width={600} height={954} />
      </motion.div>
    </Rise>
  );
}
