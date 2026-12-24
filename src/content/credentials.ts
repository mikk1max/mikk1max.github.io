// Scans and photos that belong to an entry of the education, certificate, publication or award lists.
// Put the files in public/credentials/ and list them here by the entry id (the `id` field in the
// dictionaries). An entry with an image shows a thumbnail that opens the full picture; an entry
// with a pdf shows a link to it. Nothing is shown for an entry that is not listed.
export type Credential = { image?: string; pdf?: string };

export const credentials: Record<string, Credential> = {
  // "google-ai": { image: "/credentials/google-ai.jpg", pdf: "/credentials/google-ai.pdf" },
};
