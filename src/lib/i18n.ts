import en, { type Dict } from "@/content/en";
import pl from "@/content/pl";
import uk from "@/content/uk";
import { defaultLang, langs, type Lang } from "@/content/site";

const dicts: Record<Lang, Dict> = { en, pl, uk };

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}

export function getDict(lang: string): Dict {
  return dicts[isLang(lang) ? lang : defaultLang];
}
