"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/* ------------------------------------------------------------------ shared board context */

export type Offset = { x: number; y: number };

export type BoardCtxValue = {
  board: boolean;
  reduce: boolean;
  // Current camera scale, used to turn screen pixels into board pixels while dragging.
  scale: () => number;
  offsets: React.RefObject<Record<string, Offset>>;
  saveOffset: (id: string, o: Offset) => void;
  resetNonce: number;
  raise: () => number;
  openProject: (id: string, opener: HTMLElement) => void;
  flyToZone: (id: string) => void;
  // Set by a pin while it is being dragged, so the focus camera does not chase it.
  pointerBusyRef: React.RefObject<boolean>;
};

const noop = () => {};
export const BoardCtx = createContext<BoardCtxValue>({
  board: false,
  reduce: true,
  scale: () => 1,
  offsets: { current: {} },
  saveOffset: noop,
  resetNonce: 0,
  raise: () => 1,
  openProject: noop,
  flyToZone: noop,
  pointerBusyRef: { current: false },
});

export const useBoard = () => useContext(BoardCtx);

export const STORE_KEY = "d4-board-v1";
export const GRID = 24;

// A stable small angle per object, so the wall looks hand-pinned but never shuffles between visits.
export function tiltFor(id: string, max = 1.6) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  const u = ((h >>> 0) % 1000) / 999;
  return Math.round((u * 2 - 1) * max * 100) / 100;
}

const INTERACTIVE = 'a, button, input, select, textarea, summary, label, [role="slider"], [role="radio"], [role="tab"], .sc, [data-nodrag]';

/* ------------------------------------------------------------------ pin: one physical object */

type PinProps = {
  id: string;
  className?: string;
  children: ReactNode;
  tilt?: number;
  labelledBy?: string;
  label?: string;
  as?: "div" | "li" | "article" | "figure";
};

// An object on the wall. In list mode it is a plain element. On the board it can be dragged, it
// lifts while held, glides a little after release and snaps to the grid; Alt and the arrows move
// it from the keyboard. Its offset is remembered in localStorage.
export function Pin(props: PinProps) {
  const { board } = useBoard();
  const Tag = props.as ?? "div";
  if (!board) return <Tag className={`d4-pin ${props.className ?? ""}`}>{props.children}</Tag>;
  return <BoardPin {...props} />;
}

const MotionTags = { div: motion.div, li: motion.li, article: motion.article, figure: motion.figure };

function BoardPin({ id, className = "", children, tilt, labelledBy, label, as = "div" }: PinProps) {
  const { scale, offsets, saveOffset, resetNonce, raise, reduce, pointerBusyRef } = useBoard();
  const base = tilt ?? tiltFor(id);
  const start = offsets.current[id] ?? { x: 0, y: 0 };
  const x = useMotionValue(start.x);
  const y = useMotionValue(start.y);
  const rot = useMotionValue(base);
  const lift = useMotionValue(0);
  const [z, setZ] = useState<number | undefined>(undefined);
  const drag = useRef<{ px: number; py: number; ox: number; oy: number; moved: boolean; id: number; samples: { t: number; x: number; y: number }[] } | null>(null);
  const swallow = useRef(false);

  useEffect(() => {
    if (!resetNonce) return;
    const o = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 260, damping: 30 };
    animate(x, 0, o);
    animate(y, 0, o);
  }, [resetNonce, reduce, x, y]);

  const settle = (vx: number, vy: number) => {
    const clampV = (v: number) => Math.max(-260, Math.min(260, v * 0.14));
    const tx = Math.round((x.get() + clampV(vx)) / GRID) * GRID;
    const ty = Math.round((y.get() + clampV(vy)) / GRID) * GRID;
    if (reduce) {
      x.set(tx);
      y.set(ty);
      lift.set(0);
      rot.set(base);
    } else {
      animate(x, tx, { type: "spring", stiffness: 320, damping: 30, velocity: vx });
      animate(y, ty, { type: "spring", stiffness: 320, damping: 30, velocity: vy });
      animate(lift, 0, { type: "spring", stiffness: 300, damping: 26 });
      animate(rot, base, { type: "spring", stiffness: 200, damping: 18 });
    }
    saveOffset(id, { x: tx, y: ty });
  };

  const Tag = MotionTags[as];
  return (
    <Tag
      className={`d4-pin is-live ${className}`}
      data-pin={id}
      tabIndex={0}
      role={as === "div" ? "group" : undefined}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      style={{ x, y, rotate: rot, zIndex: z, ["--lift" as string]: lift }}
      onPointerDown={(e: React.PointerEvent<HTMLElement>) => {
        if (e.button !== 0 || (e.target as Element).closest(INTERACTIVE)) return;
        e.stopPropagation();
        drag.current = { px: e.clientX, py: e.clientY, ox: x.get(), oy: y.get(), moved: false, id: e.pointerId, samples: [] };
      }}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        const s = scale();
        const dx = (e.clientX - d.px) / s;
        const dy = (e.clientY - d.py) / s;
        if (!d.moved) {
          if (Math.hypot(dx * s, dy * s) < 5) return;
          d.moved = true;
          pointerBusyRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          setZ(raise());
          if (reduce) lift.set(1);
          else animate(lift, 1, { type: "spring", stiffness: 400, damping: 28 });
        }
        x.set(d.ox + dx);
        y.set(d.oy + dy);
        const now = performance.now();
        d.samples.push({ t: now, x: d.ox + dx, y: d.oy + dy });
        if (d.samples.length > 6) d.samples.shift();
        // a held sheet swings a little in the direction it travels
        if (!reduce && d.samples.length > 1) {
          const a = d.samples[d.samples.length - 2];
          const b = d.samples[d.samples.length - 1];
          const vx = ((b.x - a.x) / Math.max(1, b.t - a.t)) * 1000;
          rot.set(base + Math.max(-5, Math.min(5, vx / 260)));
        }
      }}
      onPointerUp={(e: React.PointerEvent<HTMLElement>) => {
        const d = drag.current;
        drag.current = null;
        if (!d || !d.moved) return;
        swallow.current = true;
        window.setTimeout(() => {
          swallow.current = false;
          pointerBusyRef.current = false;
        }, 60);
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        const sm = d.samples;
        let vx = 0;
        let vy = 0;
        if (sm.length > 1) {
          const a = sm[0];
          const b = sm[sm.length - 1];
          const dt = Math.max(16, b.t - a.t);
          if (performance.now() - b.t < 90) {
            vx = ((b.x - a.x) / dt) * 1000;
            vy = ((b.y - a.y) / dt) * 1000;
          }
        }
        settle(vx, vy);
      }}
      onPointerCancel={() => {
        if (drag.current?.moved) settle(0, 0);
        drag.current = null;
        pointerBusyRef.current = false;
      }}
      onClickCapture={(e: React.MouseEvent) => {
        if (swallow.current) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => {
        if (!e.altKey || e.target !== e.currentTarget) return;
        const k = e.key;
        const dx = k === "ArrowLeft" ? -GRID : k === "ArrowRight" ? GRID : 0;
        const dy = k === "ArrowUp" ? -GRID : k === "ArrowDown" ? GRID : 0;
        if (!dx && !dy) return;
        e.preventDefault();
        e.stopPropagation();
        const tx = Math.round((x.get() + dx) / GRID) * GRID;
        const ty = Math.round((y.get() + dy) / GRID) * GRID;
        if (reduce) {
          x.set(tx);
          y.set(ty);
        } else {
          animate(x, tx, { type: "spring", stiffness: 500, damping: 36 });
          animate(y, ty, { type: "spring", stiffness: 500, damping: 36 });
        }
        saveOffset(id, { x: tx, y: ty });
      }}
    >
      {children}
    </Tag>
  );
}
