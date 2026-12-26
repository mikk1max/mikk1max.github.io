import type { VariantDef } from "../types";
import { R1 } from "./R1";
import { R2 } from "./R2";
import { R3 } from "./R3";
import { R4 } from "./R4";
import { R5 } from "./R5";
import "./recognition.css";

// Five alternative designs of this section. Each one is a component taking { dict, lang }.
export const variants: VariantDef[] = [
  { id: "1", name: "Exhibit", Component: R1 },
  { id: "2", name: "Index with floating scan", Component: R2 },
  { id: "3", name: "Year ledger", Component: R3 },
  { id: "4", name: "Desk", Component: R4 },
  { id: "5", name: "Running text", Component: R5 },
];
