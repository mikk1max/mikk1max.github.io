// The ONLY place with prices. All are net starting prices ("from"); edit the numbers here.
// pln is shown in Polish, eur in English and Ukrainian. `unit: "hour"` means the price is per hour.
export type RowId = "website" | "redesign" | "webapp" | "mobile" | "support";

export const rows: { id: RowId; pln: number; eur: number; unit?: "hour" }[] = [
  { id: "website", pln: 2000, eur: 470 },
  { id: "redesign", pln: 2500, eur: 580 },
  { id: "webapp", pln: 8000, eur: 1900 },
  { id: "mobile", pln: 12000, eur: 2800 },
  { id: "support", pln: 100, eur: 24, unit: "hour" },
];
