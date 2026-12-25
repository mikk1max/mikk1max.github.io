import { IBM_Plex_Sans, Unbounded } from "next/font/google";

// Display: Unbounded, a wide variable grotesk with full Cyrillic, set large and light like a title card.
// Text: IBM Plex Sans, quiet and legible at reading size. Both cover latin-ext and cyrillic.
const display = Unbounded({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-d3-display",
  display: "swap",
  preload: false,
});

const text = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-d3-text",
  display: "swap",
  preload: false,
});

export const fontVars = `${display.variable} ${text.variable}`;
