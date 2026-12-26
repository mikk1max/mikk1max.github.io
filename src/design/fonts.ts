import {
  Fira_Sans_Extra_Condensed,
  Golos_Text,
  Sofia_Sans_Condensed,
} from "next/font/google";

// Display: a condensed grotesk drawn in Ukraine; text: Golos Text. Both carry
// latin, latin-ext, cyrillic and cyrillic-ext, so Polish and Ukrainian set in the same face.
const display = Sofia_Sans_Condensed({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-b-display",
  display: "swap",
  preload: false,
});

// Sofia Sans draws Cyrillic in Bulgarian letter shapes (д, т, в, п look like g, m, β, n), which reads wrong
// to a Ukrainian eye. The Ukrainian page sets its headlines in a condensed face with standard shapes instead.
const displayUk = Fira_Sans_Extra_Condensed({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-b-display-uk",
  display: "swap",
  preload: false,
});

const text = Golos_Text({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-b-text",
  display: "swap",
  preload: false,
});

export const fontClasses = `${display.variable} ${displayUk.variable} ${text.variable}`;
