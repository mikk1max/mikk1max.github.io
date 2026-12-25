import { Alegreya_Sans, Geologica } from "next/font/google";

// Labels and headlines: Geologica, a grotesk with sharp ink traps (SHRP axis) that reads like a
// cut stencil. Text and interface: Alegreya Sans, a humanist sans with a written rhythm.
// Both cover latin-ext and cyrillic, so Polish and Ukrainian set in the same faces.
const display = Geologica({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  axes: ["SHRP"],
  variable: "--d4-display",
  display: "swap",
  preload: false,
});

const text = Alegreya_Sans({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "700", "800"],
  style: ["normal", "italic"],
  variable: "--d4-text",
  display: "swap",
  preload: false,
});

export const d4Fonts = `${display.variable} ${text.variable}`;
