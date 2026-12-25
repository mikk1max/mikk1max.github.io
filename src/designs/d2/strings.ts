import type { Lang } from "@/content/site";

// The few interface words only this design needs. Everything else comes from the shared dictionaries.
export type Strings = {
  currently: string;
  built: string;
  sortBy: string;
  year: string;
  name: string;
  link: string;
  width: string;
  dragResize: string;
  online: string;
  offline: string;
  network: string;
  addEntry: string;
  entry: string;
  pending: string;
  synced: string;
  example: string;
  prevRec: string;
  nextRec: string;
  back: string;
  forward: string;
  openDoc: string;
  noProject: string;
  tapNext: string;
  more: string;
};

export const strings: Record<Lang, Strings> = {
  en: {
    currently: "Currently",
    built: "Built with Next.js. Set in Geologica and Geist.",
    sortBy: "Sort by",
    year: "Year",
    name: "Project",
    link: "Link",
    width: "Screen width",
    dragResize: "Drag to resize the screen",
    online: "Online",
    offline: "Offline",
    network: "Network",
    addEntry: "Add entry",
    entry: "Entry",
    pending: "Waiting to sync",
    synced: "Synced",
    example: "Example structure",
    prevRec: "Previous recommendation",
    nextRec: "Next recommendation",
    back: "Scroll back",
    forward: "Scroll forward",
    openDoc: "Open the document",
    noProject: "Not tied to a project in the list.",
    tapNext: "Tap the screen for the next one",
    more: "More",
  },
  pl: {
    currently: "Obecnie",
    built: "Zbudowane w Next.js. Skład: Geologica i Geist.",
    sortBy: "Sortuj według",
    year: "Rok",
    name: "Projekt",
    link: "Link",
    width: "Szerokość ekranu",
    dragResize: "Przeciągnij, aby zmienić szerokość ekranu",
    online: "Online",
    offline: "Offline",
    network: "Sieć",
    addEntry: "Dodaj wpis",
    entry: "Wpis",
    pending: "Czeka na synchronizację",
    synced: "Zsynchronizowano",
    example: "Przykładowa struktura",
    prevRec: "Poprzednia rekomendacja",
    nextRec: "Następna rekomendacja",
    back: "Przewiń wstecz",
    forward: "Przewiń dalej",
    openDoc: "Otwórz dokument",
    noProject: "Nie jest przypisane do projektu z listy.",
    tapNext: "Dotknij ekranu, aby zobaczyć następny",
    more: "Więcej",
  },
  uk: {
    currently: "Зараз",
    built: "Зроблено на Next.js. Шрифти: Geologica і Geist.",
    sortBy: "Сортувати за",
    year: "Рік",
    name: "Проєкт",
    link: "Посилання",
    width: "Ширина екрана",
    dragResize: "Потягніть, щоб змінити ширину екрана",
    online: "Онлайн",
    offline: "Офлайн",
    network: "Мережа",
    addEntry: "Додати запис",
    entry: "Запис",
    pending: "Чекає на синхронізацію",
    synced: "Синхронізовано",
    example: "Приклад структури",
    prevRec: "Попередня рекомендація",
    nextRec: "Наступна рекомендація",
    back: "Прокрутити назад",
    forward: "Прокрутити далі",
    openDoc: "Відкрити документ",
    noProject: "Не прив’язано до проєкту зі списку.",
    tapNext: "Торкніться екрана, щоб побачити наступний",
    more: "Більше",
  },
};
