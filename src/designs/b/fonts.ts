import { Golos_Text, Sofia_Sans_Condensed } from "next/font/google";

// Display: a condensed grotesk drawn in Ukraine; text: Golos Text. Both carry
// latin, latin-ext, cyrillic and cyrillic-ext, so Polish and Ukrainian set in the same face.
const display = Sofia_Sans_Condensed({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-b-display",
  display: "swap",
  preload: false,
});

const text = Golos_Text({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-b-text",
  display: "swap",
  preload: false,
});

export const fontClasses = `${display.variable} ${text.variable}`;
