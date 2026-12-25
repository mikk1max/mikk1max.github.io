// Scans of the documents that belong to an entry of the education, certificate or award lists.
// Files live in public/credentials/ and are listed here by the entry id (the `id` field in the
// dictionaries). An entry with an image shows a thumbnail that opens the full picture; an entry
// with a pdf shows a link to it. Nothing is shown for an entry that is not listed.
//
// Personal data is removed before a document goes here (the diploma has its date of birth covered,
// the diploma supplement is not published at all). Entries without a file yet:
// neoversity, kai.
export type Credential = { image?: string; pdf?: string; online?: string };

const doc = (name: string): Credential => ({ image: `/credentials/${name}.webp`, pdf: `/credentials/${name}.pdf` });

export const credentials: Record<string, Credential> = {
  "pub-auth": { image: "/credentials/pub-auth.webp", online: "https://flsc.nau.edu.ua/wp-content/uploads/2023/03/Tom-2-Polit-2022-1.pdf#page=164" },
  "google-ai": { image: "/credentials/google-ai.webp", online: "https://www.coursera.org/account/accomplishments/specialization/A7HPOQV6O0E8" },
  lut: doc("lut-diploma"),
  "nawa-b2": doc("nawa-b2"),
  "princeton-b2": doc("princeton-b2"),
  goit: doc("goit"),
  "it-elit": doc("it-elit"),
  "award-komora": doc("award-komora"),
};
