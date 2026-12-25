import { Geologica, Martian_Mono } from "next/font/google";

// Geologica for every word a person reads; Martian Mono, narrowed, only for code-like labels.
// Both carry latin-ext and cyrillic, so Polish and Ukrainian set in the same faces.
const sans = Geologica({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--d1-sans",
  display: "swap",
  preload: false,
});

const mono = Martian_Mono({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--d1-mono",
  axes: ["wdth"],
  display: "swap",
  preload: false,
});

export const d1Fonts = `${sans.variable} ${mono.variable}`;
