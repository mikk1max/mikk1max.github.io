// The ONLY place with prices. All are net starting prices ("from"); edit the numbers here.
// pln is shown in Polish, eur in English and Ukrainian. `unit: "hour"` means the price is per hour.
export type RowId = "website" | "redesign" | "webapp" | "mobile" | "support";

export const rows: { id: RowId; pln: number; eur: number; unit?: "hour" }[] = [
  { id: "website", pln: 600, eur: 140 },
  { id: "redesign", pln: 800, eur: 190 },
  { id: "webapp", pln: 2200, eur: 510 },
  { id: "mobile", pln: 3500, eur: 810 },
  { id: "support", pln: 60, eur: 14, unit: "hour" },
];
