import type { Variants } from "motion/react";

// Five ways the panel changes when the visitor picks another role (and when the section scrolls in).
// Each one is a set of variants for the incoming slide ("hidden" -> "show") and the outgoing one
// ("exit"). Only transform, opacity and clip-path move. The slides sit on top of each other inside a
// panel whose height never changes, so nothing below the section jumps.

export type Origin = { x: number; y: number; r: number };
export type Ctx = { dir: 1 | -1; origin: () => Origin };

const IN = [0.55, 0, 0.8, 0.3] as const;

type Style = {
  mode: "sync" | "wait";
  clip: boolean;
  slide: Variants;
  edge?: Variants;
};

export const MOTION: Style = {
  mode: "wait",
  clip: false,
  slide: {
    hidden: { opacity: 0, y: 0 },
    show: { opacity: 1, y: 0, transition: { duration: 0.2 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.18, ease: IN } },
  },
};
