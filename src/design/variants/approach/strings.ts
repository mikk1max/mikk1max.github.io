import type { Lang } from "@/content/site";

// UI words the alternative designs of "How I work" need that the dictionaries do not have yet.
export const strings: Record<
  Lang,
  {
    solo: string;
    team: string;
    lead: string;
    pick: string;
    all: string;
    next: string;
    prev: string;
  }
> = {
  en: {
    solo: "On my own",
    team: "With a team",
    lead: "I can be your",
    pick: "Choose a role",
    all: "Show all",
    next: "Next role",
    prev: "Previous role",
  },
  pl: {
    solo: "Samodzielnie",
    team: "W zespole",
    lead: "Pracuję jako",
    pick: "Wybierz rolę",
    all: "Pokaż wszystkie",
    next: "Następna rola",
    prev: "Poprzednia rola",
  },
  uk: {
    solo: "Самостійно",
    team: "У команді",
    lead: "Працюю як",
    pick: "Оберіть роль",
    all: "Показати всі",
    next: "Наступна роль",
    prev: "Попередня роль",
  },
};
