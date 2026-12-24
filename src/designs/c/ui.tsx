"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useSpring, type HTMLMotionProps } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { shots, shotSrc, type Device } from "@/content/shots";

/** True on a precise pointer with hover and without a reduced-motion request. */
export function useFine() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setFine(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return fine;
}

/** Pulls a button a little toward the pointer. Inert for touch and reduced motion. */
export function Magnetic({ children, strength = 0.28 }: { children: React.ReactNode; strength?: number }) {
  const fine = useFine();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.5 });
  return (
    <motion.span
      ref={ref}
      className="magnet"
      style={fine ? { x: sx, y: sy } : undefined}
      onPointerMove={(e) => {
        if (!fine || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2 - x.get())) * strength);
        y.set((e.clientY - (r.top + r.height / 2 - y.get())) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** A block that springs in when it scrolls into view, staggered by `index`. */
export function Pop({ index = 0, ...rest }: { index?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.8, delay: Math.min(index, 6) * 0.06 }}
      {...rest}
    />
  );
}

/** A count that rolls up to a real number the first time it is seen. */
export function Roll({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  useEffect(() => {
    const el = ref.current;
    if (!seen || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = "0";
    const c = animate(0, value, { duration: 1.1, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => (el.textContent = String(Math.round(v))) });
    return () => c.stop();
  }, [seen, value]);
  return (
    <span ref={ref} className="roll">
      {value}
    </span>
  );
}

/** A screenshot in the light and, where the product has one, the dark theme of the site. */
export function ThemedShot({ id, device, alt, sizes, priority }: { id: string; device: Device; alt: string; sizes: string; priority?: boolean }) {
  const data = shots[id];
  const [w, h] = data.size[device];
  const dark = data.themes.includes("dark");
  return (
    <>
      <Image className={dark ? "th-l has-d" : "th-l"} src={shotSrc(id, device, "light")} alt={alt} width={w} height={h} sizes={sizes} priority={priority} />
      {dark && <Image className="th-d" src={shotSrc(id, device, "dark")} alt={alt} width={w} height={h} sizes={sizes} priority={priority} />}
    </>
  );
}

export function Chev() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}
