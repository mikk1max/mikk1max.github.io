// Starting points for a client. Set `price` (for example "from 4 000 PLN") to show it on the card;
// without it the card says that the quote comes after a short call.
export type PackageId = "website" | "webapp" | "mobile" | "team";
export const packages: { id: PackageId; price?: string }[] = [
  { id: "website" },
  { id: "webapp" },
  { id: "mobile" },
  { id: "team" },
];
