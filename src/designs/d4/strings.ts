import type { Lang } from "@/content/site";

// Interface strings that only the Canvas design needs. All content comes from the shared dictionaries.
export type D4Strings = {
  intro: string;
  start: string;
  view: string;
  board: string;
  list: string;
  goTo: string;
  zoomIn: string;
  zoomOut: string;
  overview: string;
  reset: string;
  help: string;
  map: string;
  open: string;
  back: string;
  built: string;
  keys: { pan: string; zoom: string; jump: string; ends: string; drag: string; move: string; esc: string };
  hint: string;
  moved: string;
  projects: string;
};

export const strings: Record<Lang, D4Strings> = {
  en: {
    intro: "Intro",
    start: "Start a project",
    view: "View",
    board: "Board",
    list: "List",
    goTo: "Go to",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    overview: "Whole board",
    reset: "Reset layout",
    help: "Keys and gestures",
    map: "Board map",
    open: "Open project",
    back: "Back to the board",
    built: "Built with Next.js. Set in Geologica and Alegreya Sans.",
    keys: {
      pan: "Scroll, drag the background or use the arrows and WASD to move around.",
      zoom: "Pinch, Ctrl and scroll, or + and − to zoom.",
      jump: "1 to 9 jump to a zone, 0 shows the whole board.",
      ends: "Home goes to the intro, End to contact.",
      drag: "Drag any object to rearrange the board. Your layout is saved in this browser.",
      move: "With an object focused, Alt and the arrows move it.",
      esc: "Esc closes an open project.",
    },
    hint: "This is a board: scroll or drag to look around, or switch to List to read it top to bottom.",
    moved: "Moved",
    projects: "Projects",
  },
  pl: {
    intro: "Wstęp",
    start: "Zacznijmy projekt",
    view: "Widok",
    board: "Tablica",
    list: "Lista",
    goTo: "Przejdź do",
    zoomIn: "Przybliż",
    zoomOut: "Oddal",
    overview: "Cała tablica",
    reset: "Przywróć układ",
    help: "Klawisze i gesty",
    map: "Mapa tablicy",
    open: "Otwórz projekt",
    back: "Wróć do tablicy",
    built: "Zbudowane w Next.js. Skład: Geologica i Alegreya Sans.",
    keys: {
      pan: "Przewijaj, przeciągaj tło albo używaj strzałek i WASD, żeby się poruszać.",
      zoom: "Zsuń palce, Ctrl i przewijanie albo + i − zmieniają przybliżenie.",
      jump: "1 do 9 przenoszą do strefy, 0 pokazuje całą tablicę.",
      ends: "Home wraca do wstępu, End przenosi do kontaktu.",
      drag: "Każdy element możesz przeciągnąć. Układ zapisuje się w tej przeglądarce.",
      move: "Gdy element ma fokus, Alt i strzałki go przesuwają.",
      esc: "Esc zamyka otwarty projekt.",
    },
    hint: "To jest tablica: przewijaj lub przeciągaj, żeby się rozejrzeć, albo przełącz na Listę i czytaj od góry do dołu.",
    moved: "Przesunięto",
    projects: "Projekty",
  },
  uk: {
    intro: "Вступ",
    start: "Розпочнімо проєкт",
    view: "Вигляд",
    board: "Дошка",
    list: "Список",
    goTo: "Перейти до",
    zoomIn: "Наблизити",
    zoomOut: "Віддалити",
    overview: "Уся дошка",
    reset: "Скинути розкладку",
    help: "Клавіші та жести",
    map: "Мапа дошки",
    open: "Відкрити проєкт",
    back: "Назад до дошки",
    built: "Зроблено на Next.js. Шрифти: Geologica і Alegreya Sans.",
    keys: {
      pan: "Прокручуйте, тягніть тло або користуйтеся стрілками й WASD, щоб пересуватися.",
      zoom: "Зведіть пальці, Ctrl і прокрутка або + і − змінюють масштаб.",
      jump: "1–9 переносять до зони, 0 показує всю дошку.",
      ends: "Home повертає до вступу, End веде до контактів.",
      drag: "Будь-який об’єкт можна перетягнути. Розкладка зберігається в цьому браузері.",
      move: "Коли об’єкт у фокусі, Alt і стрілки його пересувають.",
      esc: "Esc закриває відкритий проєкт.",
    },
    hint: "Це дошка: прокручуйте або тягніть, щоб роздивитися, чи перемкніться на Список і читайте згори донизу.",
    moved: "Переміщено",
    projects: "Проєкти",
  },
};
