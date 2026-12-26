import type { Lang } from "@/content/site";

// Words used only by the role graphics. Stage names (brief, design, build...) live in copy.ts.
type Strings = {
  upTo10: string;
  oneOfTeam: string;
  myPart: string;
  decisions: string;
  coordination: string;
  delivery: string;
};

export const strings: Record<Lang, Strings> = {
  en: {
    upTo10: "Up to 10 people",
    oneOfTeam: "One of the team",
    myPart: "My part",
    decisions: "Decisions",
    coordination: "Coordination",
    delivery: "Delivery",
  },
  pl: {
    upTo10: "Do 10 osób",
    oneOfTeam: "Jeden z zespołu",
    myPart: "Moja część",
    decisions: "Decyzje",
    coordination: "Koordynacja",
    delivery: "Dowiezienie",
  },
  uk: {
    upTo10: "До 10 людей",
    oneOfTeam: "Один із команди",
    myPart: "Моя частина",
    decisions: "Рішення",
    coordination: "Координація",
    delivery: "Результат",
  },
};
