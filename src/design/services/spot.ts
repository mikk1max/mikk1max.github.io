"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useMedia } from "../hooks";

// Pointer effects are for a mouse or trackpad only.
export const useFine = () => useMedia("(hover: hover) and (pointer: fine)");

// One light for a whole block: writes --{name}-x / -y (px, relative to the element) and
// --{name}-on (0 or 1). The light trails the pointer a little; with reduced motion it sits exactly
// under it. Nothing happens for touch.
export function useSpot<T extends HTMLElement>(name: string) {
  const fine = useFine();
  const reduce = useReducedMotion();
  const ref = useRef<T>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const paint = () => {
    const el = ref.current;
    if (!el) return;
    const p = pos.current;
    const k = reduce ? 1 : 0.2;
    p.x += (target.current.x - p.x) * k;
    p.y += (target.current.y - p.y) * k;
    el.style.setProperty(`--${name}-x`, `${p.x.toFixed(1)}px`);
    el.style.setProperty(`--${name}-y`, `${p.y.toFixed(1)}px`);
    raf.current =
      Math.abs(target.current.x - p.x) + Math.abs(target.current.y - p.y) > 0.4
        ? requestAnimationFrame(paint)
        : 0;
  };
  const onPointerMove = (e: React.PointerEvent<T>) => {
    if (!fine || e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (el.style.getPropertyValue(`--${name}-on`) !== "1") {
      // Entering: the light starts where the pointer is, not where it left.
      pos.current = { x, y };
      el.style.setProperty(`--${name}-on`, "1");
    }
    target.current = { x, y };
    if (!raf.current) raf.current = requestAnimationFrame(paint);
  };
  const onPointerLeave = (e: React.PointerEvent<T>) =>
    e.currentTarget.style.setProperty(`--${name}-on`, "0");
  return { ref, fine, handlers: { onPointerMove, onPointerLeave } };
}
