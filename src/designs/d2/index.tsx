import type { DesignProps } from "../registry";
import { d2Fonts } from "./fonts";
import { Home } from "./Home";
import "./d2.css";

// Design 2, "Bento": the page as a set of composed boards on a warm neutral ground.
export default function D2({ lang, dict }: DesignProps) {
  return (
    <div className={`d2 ${d2Fonts}`} id="top">
      <Home lang={lang} dict={dict} />
    </div>
  );
}
