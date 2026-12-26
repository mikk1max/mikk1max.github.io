import type { VariantDef } from "../types";
import { A1 } from "./A1";
import { A2 } from "./A2";
import { A3 } from "./A3";
import { A4 } from "./A4";
import { A5 } from "./A5";
import "./approach.css";

// Five alternative designs of this section. Each one is a component taking { dict, lang }.
export const variants: VariantDef[] = [
  { id: "1", name: "Two sides", Component: A1 },
  { id: "2", name: "The sentence", Component: A2 },
  { id: "3", name: "Contact sheet", Component: A3 },
  { id: "4", name: "Ink bands", Component: A4 },
  { id: "5", name: "Index dividers", Component: A5 },
];
