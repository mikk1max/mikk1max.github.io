// The ONLY place with prices. All are net starting prices ("from"); edit the numbers here.
// pln is shown in Polish, eur in English and Ukrainian. `unit: "hour"` means the price is per hour.
export type RowId = "website" | "redesign" | "webapp" | "mobile" | "support";

export const rows: { id: RowId; pln: number; eur: number; unit?: "hour" }[] = [
  { id: "website", pln: 800, eur: 190 },
  { id: "redesign", pln: 1000, eur: 240 },
  { id: "webapp", pln: 3000, eur: 700 },
  { id: "mobile", pln: 5000, eur: 1150 },
  { id: "support", pln: 70, eur: 16, unit: "hour" },
];
