import type { Lang } from "@/content/site";
import { bundles, items, type Bundle, type ItemId, type Money, type PriceItem } from "./prices";

export type Currency = keyof Money;
export const currencyOf = (lang: Lang): Currency => (lang === "pl" ? "pln" : "eur");

const NB = "\u00a0";
const group = (n: number, sep: string) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);

// "3 500 zł" in Polish, "€2,800" in English, "2 800 €" in Ukrainian. Spaces never break inside a price.
export function money(n: number, lang: Lang): string {
  if (lang === "pl") return `${group(n, NB)}${NB}zł`;
  if (lang === "uk") return `${group(n, NB)}${NB}€`;
  return `€${group(n, ",")}`;
}

export const itemById = (id: ItemId) => items.find((i) => i.id === id) as PriceItem;

// What a bundle would cost bought separately (monthly support counted for the months it includes).
export function separately(b: Bundle, cur: Currency): number {
  return b.items.reduce((sum, id) => {
    const it = itemById(id);
    return sum + (it.unit === "month" ? it.from[cur] * (b.supportMonths ?? 1) : it.from[cur]);
  }, 0);
}

export type Line = { kind: "item"; id: ItemId; amount: number; hours?: number } | { kind: "bundle"; id: Bundle["id"]; amount: number; saving: number };

export type Estimate = {
  lines: Line[];
  oneOff: number;
  monthly: number;
  // Monthly support that starts after the months a bundle already includes.
  monthlyAfterBundle: boolean;
  weeks: [number, number] | null;
  // A ticked one-off job without a usual timeline (agreed on the call).
  openTimeline: boolean;
  count: number;
};

// The total for what is ticked. Bundles are applied first, the biggest saving first, and every item
// is used by one bundle at most. Monthly support stays a separate monthly line.
export function estimate(selected: ItemId[], hourCount: number, cur: Currency): Estimate {
  const left = new Set(selected);
  const lines: Line[] = [];
  let oneOff = 0;
  let monthlyAfterBundle = false;

  const ranked = [...bundles].sort((a, b) => separately(b, cur) - b.price[cur] - (separately(a, cur) - a.price[cur]));
  for (const b of ranked) {
    if (!b.items.every((id) => left.has(id))) continue;
    b.items.forEach((id) => left.delete(id));
    if (b.items.includes("support")) monthlyAfterBundle = true;
    lines.push({ kind: "bundle", id: b.id, amount: b.price[cur], saving: separately(b, cur) - b.price[cur] });
    oneOff += b.price[cur];
  }

  for (const it of items) {
    if (!left.has(it.id) || it.unit === "month") continue;
    const amount = it.unit === "hour" ? it.from[cur] * hourCount : it.from[cur];
    lines.push({ kind: "item", id: it.id, amount, hours: it.unit === "hour" ? hourCount : undefined });
    oneOff += amount;
  }

  // Keep the receipt in page order: bundles where their first item sits.
  const order = (l: Line) => items.findIndex((i) => i.id === (l.kind === "item" ? l.id : bundles.find((b) => b.id === l.id)!.items[0]));
  lines.sort((a, b) => order(a) - order(b));

  const support = itemById("support");
  const monthly = selected.includes("support") ? support.from[cur] : 0;

  let weeks: [number, number] | null = null;
  let openTimeline = false;
  for (const it of items) {
    if (!selected.includes(it.id) || it.unit !== "once") continue;
    if (!it.weeks) {
      openTimeline = true;
      continue;
    }
    weeks = weeks ? [weeks[0] + it.weeks[0], weeks[1] + it.weeks[1]] : [...it.weeks];
  }

  return { lines, oneOff, monthly, monthlyAfterBundle, weeks, openTimeline, count: selected.length };
}
