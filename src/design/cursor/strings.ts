import type { Lang } from "@/content/site";

// What a click does, as the label cursor says it. Kept short: the label sits next to the pointer.
export type Kind =
  | "external"
  | "mail"
  | "anchor"
  | "page"
  | "lang"
  | "dialog"
  | "copy"
  | "select"
  | "expand"
  | "collapse"
  | "close"
  | "prev"
  | "next"
  | "read"
  | "drag"
  | "button";

export const labels: Record<Lang, Record<Kind, string>> = {
  en: {
    external: "Open",
    mail: "Write",
    anchor: "Go to",
    page: "Go to",
    lang: "Switch",
    dialog: "View",
    copy: "Copy",
    select: "Select",
    expand: "Expand",
    collapse: "Collapse",
    close: "Close",
    prev: "Back",
    next: "Next",
    read: "Read",
    drag: "Drag",
    button: "Click",
  },
  pl: {
    external: "Otwórz",
    mail: "Napisz",
    anchor: "Przejdź",
    page: "Przejdź",
    lang: "Zmień",
    dialog: "Zobacz",
    copy: "Kopiuj",
    select: "Wybierz",
    expand: "Rozwiń",
    collapse: "Zwiń",
    close: "Zamknij",
    prev: "Wstecz",
    next: "Dalej",
    read: "Czytaj",
    drag: "Przeciągnij",
    button: "Kliknij",
  },
  uk: {
    external: "Відкрити",
    mail: "Написати",
    anchor: "Перейти",
    page: "Перейти",
    lang: "Змінити",
    dialog: "Переглянути",
    copy: "Копіювати",
    select: "Обрати",
    expand: "Розгорнути",
    collapse: "Згорнути",
    close: "Закрити",
    prev: "Назад",
    next: "Далі",
    read: "Читати",
    drag: "Перетягнути",
    button: "Натиснути",
  },
};
