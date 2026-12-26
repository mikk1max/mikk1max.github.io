import type { VariantDef } from "../types";
import { S1 } from "./S1";
import { S2 } from "./S2";
import { S3 } from "./S3";
import { S4 } from "./S4";
import { S5 } from "./S5";
import "./services.css";

// Five alternative designs of this section. Each one is a component taking { dict, lang }.
export const variants: VariantDef[] = [
  { id: "1", name: "Lit grid", Component: S1 },
  { id: "2", name: "Word wall", Component: S2 },
  { id: "3", name: "Proof chapters", Component: S3 },
  { id: "4", name: "Spec sheet", Component: S4 },
  { id: "5", name: "Poster", Component: S5 },
];
