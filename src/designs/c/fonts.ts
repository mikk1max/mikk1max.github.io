import { Geologica, JetBrains_Mono } from "next/font/google";

// Geologica carries the display and the text; JetBrains Mono only sets small data (years, stacks, keys).
// Both ship latin, latin-ext, cyrillic and cyrillic-ext, because the site is also Polish and Ukrainian.
const sans = Geologica({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-dc-sans",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-dc-mono",
  display: "swap",
});

export const fontClasses = `${sans.variable} ${mono.variable}`;
