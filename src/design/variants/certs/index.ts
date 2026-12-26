import type { VariantDef } from "../types";
import "./certs.css";
import { C1 } from "./C1";
import { C2 } from "./C2";
import { C3 } from "./C3";
import { C4 } from "./C4";
import { C5 } from "./C5";

// Five alternative designs of this section. Each one is a component taking { dict, lang }.
export const variants: VariantDef[] = [
  { id: "1", name: "Ledger by year", Component: C1 },
  { id: "2", name: "Contact sheet", Component: C2 },
  { id: "3", name: "Filmstrip", Component: C3 },
  { id: "4", name: "Shelf with year filter", Component: C4 },
  { id: "5", name: "Spread", Component: C5 },
];
