import type { DesignProps } from "../registry";
import { Film } from "./Film";
import { fontVars } from "./fonts";
import "./d3.css";

// Design 3, "Chapters": the page reads as a short film in scenes.
export default function D3({ lang, dict }: DesignProps) {
  return <Film lang={lang} dict={dict} fontVars={fontVars} />;
}
