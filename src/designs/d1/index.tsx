import type { DesignProps } from "../registry";
import { d1Fonts } from "./fonts";
import { Workspace } from "./Workspace";
import "./d1.css";

// Design 1, "Workspace": the portfolio as a calm code-editor workspace.
export default function D1({ lang, dict }: DesignProps) {
  return (
    <div className={`d1 ${d1Fonts}`}>
      <Workspace lang={lang} dict={dict} />
    </div>
  );
}
