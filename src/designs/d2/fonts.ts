import { Geist, Geologica } from "next/font/google";

// Display: Geologica (variable, with a sharpness axis); text: Geist. Both carry latin-ext and
// cyrillic, so Polish and Ukrainian set in the same faces as English.
const display = Geologica({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  axes: ["SHRP"],
  variable: "--d2-display",
  display: "swap",
  preload: false,
});

const text = Geist({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--d2-text",
  display: "swap",
  preload: false,
});

export const d2Fonts = `${display.variable} ${text.variable}`;
