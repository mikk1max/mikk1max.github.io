// Scans and photos that belong to an entry of the education, certificate or award lists.
// Put the files in public/credentials/ and list them here by the entry id (the `id` field in the
// dictionaries). An entry with an image shows a thumbnail that opens the full picture; an entry
// with a pdf shows a link to it. Nothing is shown for an entry that is not listed.
//
// The files below are MOCK-UPS (marked "SAMPLE" in the picture) to judge the layout. Replace them
// with the real documents under the same names, or change the paths.
export type Credential = { image?: string; pdf?: string };

export const credentials: Record<string, Credential> = {
  "google-ai": { image: "/credentials/mock-1.webp", pdf: "/credentials/mock.pdf" },
  "princeton-b2": { image: "/credentials/mock-2.webp" },
  goit: { image: "/credentials/mock-3.webp", pdf: "/credentials/mock.pdf" },
  "award-komora": { image: "/credentials/mock-4.webp", pdf: "/credentials/mock.pdf" },
  "pub-auth": { image: "/credentials/mock-5.webp" },
};
