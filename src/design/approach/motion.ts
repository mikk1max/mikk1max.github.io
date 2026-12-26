import type { Variants } from "motion/react";

// Five ways the panel changes when the visitor picks another role (and when the section scrolls in).
// Each one is a set of variants for the incoming slide ("hidden" -> "show") and the outgoing one
// ("exit"). Only transform, opacity and clip-path move. The slides sit on top of each other inside a
// panel whose height never changes, so nothing below the section jumps.

export type Origin = { x: number; y: number; r: number };
export type Ctx = { dir: 1 | -1; origin: () => Origin };

const OUT = [0.2, 0.8, 0.2, 1] as const;
const IN_OUT = [0.7, 0, 0.2, 1] as const;
const SLIDE = [0.65, 0, 0.15, 1] as const;
const IN = [0.55, 0, 0.8, 0.3] as const;

type Style = { mode: "sync" | "wait"; clip: boolean; slide: Variants; edge?: Variants };

export const MOTIONS: Record<number, Style> = {
  // 1. Curtain: the new role is wiped in by a clip edge with an accent bar riding it. The wipe runs
  // left to right when moving down the list and right to left when moving up.
  1: {
    mode: "sync",
    clip: false,
    slide: {
      hidden: (c: Ctx) => ({ clipPath: c.dir > 0 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)", zIndex: 2 }),
      show: { clipPath: "inset(0% 0% 0% 0%)", zIndex: 2, transition: { duration: 0.75, ease: IN_OUT }, transitionEnd: { clipPath: "none" } },
      // the old role is cut away by the same edge, so the two never overlap
      exit: (c: Ctx) => ({
        zIndex: 1,
        clipPath: ["inset(0% 0% 0% 0%)", c.dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)"],
        transition: { duration: 0.75, ease: IN_OUT },
      }),
    },
    edge: {
      hidden: (c: Ctx) => ({ x: c.dir > 0 ? "-100%" : "100%", opacity: 1 }),
      show: { x: "0%", opacity: [1, 1, 0], transition: { x: { duration: 0.75, ease: IN_OUT }, opacity: { duration: 0.95, times: [0, 0.78, 1] } } },
    },
  },
  // 2. Carousel: roles sit side by side in tab order and the strip moves by one, so the direction
  // always matches the list.
  2: {
    mode: "sync",
    clip: true,
    slide: {
      hidden: (c: Ctx) => ({ x: `${c.dir * 100}%`, opacity: 1, zIndex: 2 }),
      show: { x: "0%", opacity: 1, zIndex: 2, transition: { duration: 0.7, ease: SLIDE } },
      exit: (c: Ctx) => ({ x: `${c.dir * -100}%`, zIndex: 1, transition: { duration: 0.7, ease: SLIDE } }),
    },
  },
  // 3. Typeset: the graphic is built piece by piece and the text rises word by word from behind a
  // baseline (the staggering itself is CSS keyed to .ap-m3, see approach.css).
  3: {
    mode: "wait",
    clip: false,
    slide: {
      hidden: { opacity: 0, y: 0 },
      show: { opacity: 1, y: 0, transition: { duration: 0.2 } },
      exit: { opacity: 0, y: -10, transition: { duration: 0.18, ease: IN } },
    },
  },
  // 4. Aperture: the new role opens as a circle from the side of the tab that was clicked (from the
  // left on wide screens, from above when the tabs sit over the panel), with a slight zoom.
  4: {
    mode: "sync",
    clip: true,
    slide: {
      hidden: (c: Ctx) => {
        const o = c.origin();
        return { clipPath: `circle(0px at ${o.x}px ${o.y}px)`, scale: 0.94, transformOrigin: `${o.x}px ${o.y}px`, zIndex: 2 };
      },
      show: (c: Ctx) => {
        const o = c.origin();
        return {
          clipPath: `circle(${Math.ceil(o.r)}px at ${o.x}px ${o.y}px)`,
          scale: 1,
          transformOrigin: `${o.x}px ${o.y}px`,
          zIndex: 2,
          transition: { duration: 0.85, ease: SLIDE },
          transitionEnd: { clipPath: "none" },
        };
      },
      exit: { zIndex: 1, opacity: 0, transition: { duration: 0.3, ease: IN } },
    },
  },
  // 5. Card turn: the panel turns like a card on its vertical axis; the side it turns towards
  // follows the tab order.
  5: {
    mode: "wait",
    clip: false,
    slide: {
      hidden: (c: Ctx) => ({ rotateY: c.dir * 75, opacity: 0, transformPerspective: 1400 }),
      show: { rotateY: 0, opacity: 1, transformPerspective: 1400, transition: { duration: 0.6, ease: OUT, opacity: { duration: 0.2 } } },
      exit: (c: Ctx) => ({ rotateY: c.dir * -75, opacity: 0, transformPerspective: 1400, transition: { duration: 0.3, ease: IN, opacity: { duration: 0.12, delay: 0.18 } } }),
    },
  },
};
