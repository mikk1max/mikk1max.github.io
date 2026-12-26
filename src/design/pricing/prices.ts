// The ONLY place with prices. All are net starting prices ("from"); edit the numbers here.
// pln is shown in Polish, eur in English and Ukrainian. `unit: "hour"` means the price is per hour.
export type RowId = "website" | "redesign" | "webapp" | "mobile" | "support";

export const rows: { id: RowId; pln: number; eur: number; unit?: "hour" }[] = [
  { id: "website", pln: 1200, eur: 280 },
  { id: "redesign", pln: 1500, eur: 350 },
  { id: "webapp", pln: 4500, eur: 1050 },
  { id: "mobile", pln: 7000, eur: 1650 },
  { id: "support", pln: 80, eur: 19, unit: "hour" },
];
