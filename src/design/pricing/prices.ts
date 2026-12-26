// THE PRICE LIST. Every number on the pricing section comes from this file, nowhere else.
//
// - All prices are NET starting prices ("from"). The exact quote comes after a short call.
// - Each price is stored twice: `pln` is shown on the Polish page, `eur` on the English and Ukrainian.
// - `weeks` is the usual time to build, as [shortest, longest]. Leave it out and the page says
//   that the timeline is agreed on the call.
// - Names and descriptions are in ./copy.ts (one entry per id, in every language).

export type Money = { pln: number; eur: number };
export type ItemId = "website" | "redesign" | "webapp" | "mobile" | "audit" | "support" | "hourly";
// once: a one-off job. month: a monthly fee. hour: a rate per hour.
export type Unit = "once" | "month" | "hour";
export type Group = "build" | "care";

export type PriceItem = { id: ItemId; group: Group; from: Money; unit: Unit; weeks?: [number, number] };

// The order here is the order on the page.
export const items: PriceItem[] = [
  // New business website or landing page, up to 5 pages.
  { id: "website", group: "build", from: { pln: 3500, eur: 800 }, unit: "once", weeks: [1, 2] },
  // Redesign of a site the client already has.
  { id: "redesign", group: "build", from: { pln: 4500, eur: 1050 }, unit: "once" },
  // Web app or MVP: login, database, admin panel.
  { id: "webapp", group: "build", from: { pln: 12000, eur: 2800 }, unit: "once", weeks: [4, 8] },
  // Mobile app for iOS and Android (React Native).
  { id: "mobile", group: "build", from: { pln: 18000, eur: 4200 }, unit: "once", weeks: [6, 12] },
  // Audit and optimisation: speed, SEO, accessibility, fixing what is broken.
  { id: "audit", group: "care", from: { pln: 1500, eur: 350 }, unit: "once" },
  // Monthly support, about 8 hours a month.
  { id: "support", group: "care", from: { pln: 1200, eur: 280 }, unit: "month" },
  // Small fixes by the hour (see `hours` below for the minimum).
  { id: "hourly", group: "care", from: { pln: 150, eur: 35 }, unit: "hour" },
];

// The hour counter on the "by the hour" line.
export const hours = { min: 1, max: 40, start: 2 };

// Bundles: a combined price about 10% below the separate prices.
// `items` must all be ticked for the bundle price to apply. `supportMonths` is how many months of
// monthly support the bundle price already includes (the separate price counts them at the monthly fee).
export type BundleId = "launch" | "refresh" | "app";
export type Bundle = { id: BundleId; items: ItemId[]; supportMonths?: number; price: Money };

export const bundles: Bundle[] = [
  // Website + first month of support. Separately 3 500 + 1 200 = 4 700 PLN (800 + 280 = 1 080 EUR).
  { id: "launch", items: ["website", "support"], supportMonths: 1, price: { pln: 4200, eur: 970 } },
  // Redesign + audit and optimisation. Separately 4 500 + 1 500 = 6 000 PLN (1 050 + 350 = 1 400 EUR).
  { id: "refresh", items: ["redesign", "audit"], price: { pln: 5400, eur: 1260 } },
  // Mobile app + 2 months of support after launch. Separately 18 000 + 2 x 1 200 = 20 400 PLN (4 200 + 2 x 280 = 4 760 EUR).
  { id: "app", items: ["mobile", "support"], supportMonths: 2, price: { pln: 18400, eur: 4300 } },
];
