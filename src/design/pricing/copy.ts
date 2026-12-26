import type { Lang } from "@/content/site";
import type { BundleId, ItemId } from "./prices";

// Every word of the pricing section, in three languages. Prices live in ./prices.ts.

type Text = {
  title: string;
  intro: string;
  groups: { build: string; care: string; bundles: string };
  items: Record<ItemId, { name: string; what: string }>;
  bundles: Record<BundleId, { name: string; what: string }>;
  from: string;
  perMonth: string;
  perHour: string;
  hourShort: string;
  monthly: string;
  minHour: string;
  time: string;
  agreed: string;
  restAgreed: string;
  weeks: (a: number, b: number) => string;
  hours: { label: string; less: string; more: string };
  separately: string;
  together: string;
  addBundle: string;
  estimate: {
    title: string;
    empty: string;
    total: string;
    net: string;
    saving: string;
    timeline: string;
    supportPlus: string;
    supportThen: string;
    clear: string;
    send: string;
    write: string;
    linkedin: string;
    fine: string;
    chosen: (n: number) => string;
    see: string;
  };
  factors: { title: string; items: { name: string; what: string }[] };
  steps: { title: string; items: { name: string; what: string }[] };
  mail: { subject: string; hello: string; want: string; bundle: string; estimate: string; timeline: string; about: string };
};

const plural = (lang: "pl" | "uk", n: number, forms: { one: string; few: string; many: string }) => {
  const r = new Intl.PluralRules(lang).select(n);
  return r === "one" ? forms.one : r === "few" ? forms.few : forms.many;
};

export const text: Record<Lang, Text> = {
  en: {
    title: "What it costs",
    intro: "Starting prices for the work I am asked for most. Tick what you need to see a rough total and timeline, then send it to me. The exact price comes after a short free call.",
    groups: { build: "Something new", care: "Fix, improve, look after", bundles: "Together for less" },
    items: {
      website: { name: "Website or landing page", what: "Up to 5 pages, a clean layout for your business, works on phones, loads fast, basic SEO and help with the launch." },
      redesign: { name: "Website redesign", what: "A new look for the site you already have. Your content moves over, it works on phones and old links keep working." },
      webapp: { name: "Web app or MVP", what: "A first working version of your product: login, a database and an admin panel for content and users, online and ready to show." },
      mobile: { name: "Mobile app for iOS and Android", what: "One app for both platforms, built in React Native: screens, accounts, a backend and help publishing it in the App Store and Google Play." },
      audit: { name: "Audit and optimisation", what: "I check speed, SEO and accessibility, write down what is wrong in plain words and fix the most important problems." },
      support: { name: "Monthly support", what: "About 8 hours a month for updates, fixes, small changes and new content." },
      hourly: { name: "Small fixes, by the hour", what: "For one-off jobs: a bug, a new section, a text or photo change." },
    },
    bundles: {
      launch: { name: "Website + first month of support", what: "We launch the site and I stay on hand for the first month for fixes and changes." },
      refresh: { name: "Redesign + audit and optimisation", what: "A new look, plus a site that loads faster and is easier to use for everyone." },
      app: { name: "Mobile app + 2 months of support", what: "After the release I stay on to fix what real users find and ship updates." },
    },
    from: "from",
    perMonth: "/\u00a0month",
    perHour: "/\u00a0hour",
    hourShort: "h",
    monthly: "Every month",
    minHour: "Minimum 1 hour",
    time: "Time",
    agreed: "agreed on the call",
    restAgreed: "the rest agreed on the call",
    weeks: (a, b) => `${a}–${b}\u00a0weeks`,
    hours: { label: "Hours", less: "Fewer hours", more: "More hours" },
    separately: "separately",
    together: "together",
    addBundle: "Add to estimate",
    estimate: {
      title: "Your estimate",
      empty: "Nothing ticked yet. Pick what you need and the price adds up here.",
      total: "Total, net",
      net: "net",
      saving: "Together for less",
      timeline: "Usual timeline",
      supportPlus: "Plus support",
      supportThen: "Then support, if you want it,",
      clear: "Clear",
      send: "Send this to me by e-mail",
      write: "Write to me",
      linkedin: "or message me on LinkedIn",
      fine: "Net starting prices. The exact price comes after a short free call, once I know the scope. Hosting, domain and app store accounts are paid by you, separately.",
      chosen: (n) => `${n} ticked`,
      see: "See estimate",
    },
    factors: {
      title: "What changes the price",
      items: [
        { name: "Pages and screens", what: "More pages or app screens mean more work." },
        { name: "Texts and photos", what: "Ready from you, or written and picked by me." },
        { name: "Design", what: "Your own layout, or a design made from scratch." },
        { name: "Integrations", what: "Payments, a content editor (CMS), e-mail, maps and similar." },
        { name: "Languages", what: "Each extra language (English, Polish, Ukrainian) adds work." },
        { name: "Deadline", what: "A tight date means putting other work aside." },
        { name: "Hosting and domain", what: "I can set them up for you or use the ones you have. Their fees are yours." },
      ],
    },
    steps: {
      title: "What happens next",
      items: [
        { name: "You write to me", what: "A few sentences are enough: what you need and by when." },
        { name: "A short free call", what: "We talk through the details and I ask about the things that affect the price." },
        { name: "A written quote", what: "Scope, price and timeline in writing, before any work starts." },
        { name: "Build and launch", what: "You see progress along the way, then I launch it and hand everything over." },
      ],
    },
    mail: {
      subject: "Project enquiry",
      hello: "Hello,",
      want: "I would like a quote for:",
      bundle: "Bundle",
      estimate: "Estimate from the price list",
      timeline: "Usual timeline",
      about: "A few words about my project:",
    },
  },
  pl: {
    title: "Ile to kosztuje",
    intro: "Ceny startowe za zlecenia, o które pytają mnie najczęściej. Zaznacz, czego potrzebujesz, a zobaczysz orientacyjną kwotę i czas realizacji, potem wyślij mi to. Dokładną cenę podam po krótkiej, bezpłatnej rozmowie.",
    groups: { build: "Coś nowego", care: "Poprawki, optymalizacja, opieka", bundles: "Razem taniej" },
    items: {
      website: { name: "Strona firmowa lub landing page", what: "Do 5 podstron, przejrzysty układ pod Twoją firmę, działa na telefonach, szybko się ładuje, podstawowe SEO i pomoc przy uruchomieniu." },
      redesign: { name: "Redesign strony", what: "Nowy wygląd strony, którą już masz. Przenoszę treści, strona działa na telefonach, a stare linki dalej działają." },
      webapp: { name: "Aplikacja webowa lub MVP", what: "Pierwsza działająca wersja Twojego produktu: logowanie, baza danych i panel administracyjny do treści i użytkowników, online i gotowa do pokazania." },
      mobile: { name: "Aplikacja mobilna na iOS i Android", what: "Jedna aplikacja na obie platformy w React Native: ekrany, konta, backend i pomoc z publikacją w App Store i Google Play." },
      audit: { name: "Audyt i optymalizacja", what: "Sprawdzam szybkość, SEO i dostępność, opisuję problemy prostym językiem i naprawiam najważniejsze." },
      support: { name: "Stała opieka", what: "Około 8 godzin w miesiącu na aktualizacje, poprawki, drobne zmiany i nowe treści." },
      hourly: { name: "Drobne poprawki, za godzinę", what: "Do jednorazowych zadań: błąd, nowa sekcja, zmiana tekstu lub zdjęcia." },
    },
    bundles: {
      launch: { name: "Strona + pierwszy miesiąc opieki", what: "Uruchamiamy stronę, a przez pierwszy miesiąc jestem pod ręką do poprawek i zmian." },
      refresh: { name: "Redesign + audyt i optymalizacja", what: "Nowy wygląd, a do tego strona, która szybciej się ładuje i jest wygodniejsza dla wszystkich." },
      app: { name: "Aplikacja mobilna + 2 miesiące opieki", what: "Po publikacji zostaję, żeby poprawić to, co znajdą prawdziwi użytkownicy, i wypuszczać aktualizacje." },
    },
    from: "od",
    perMonth: "/\u00a0mies.",
    perHour: "/\u00a0godz.",
    hourShort: "godz.",
    monthly: "Co miesiąc",
    minHour: "Minimum 1 godzina",
    time: "Czas",
    agreed: "ustalimy w rozmowie",
    restAgreed: "resztę ustalimy w rozmowie",
    weeks: (a, b) => `${a}–${b}\u00a0${plural("pl", b, { one: "tydzień", few: "tygodnie", many: "tygodni" })}`,
    hours: { label: "Godziny", less: "Mniej godzin", more: "Więcej godzin" },
    separately: "osobno",
    together: "razem",
    addBundle: "Dodaj do wyceny",
    estimate: {
      title: "Twoja wycena",
      empty: "Nic jeszcze nie zaznaczono. Wybierz, czego potrzebujesz, a kwota zsumuje się tutaj.",
      total: "Razem, netto",
      net: "netto",
      saving: "Razem taniej",
      timeline: "Zwykle trwa",
      supportPlus: "Do tego opieka",
      supportThen: "Potem opieka, jeśli zechcesz,",
      clear: "Wyczyść",
      send: "Wyślij mi to e-mailem",
      write: "Napisz do mnie",
      linkedin: "lub napisz na LinkedIn",
      fine: "Ceny netto, startowe. Dokładną wycenę podam po krótkiej, bezpłatnej rozmowie, gdy poznam zakres. Hosting, domenę i konta w sklepach z aplikacjami opłacasz osobno.",
      chosen: (n) => `Zaznaczone: ${n}`,
      see: "Zobacz wycenę",
    },
    factors: {
      title: "Co wpływa na cenę",
      items: [
        { name: "Liczba podstron i ekranów", what: "Więcej podstron lub ekranów aplikacji to więcej pracy." },
        { name: "Teksty i zdjęcia", what: "Gotowe od Ciebie albo przygotowane przeze mnie." },
        { name: "Projekt graficzny", what: "Twój gotowy projekt albo projekt od zera." },
        { name: "Integracje", what: "Płatności, panel do edycji treści (CMS), e-mail, mapy i podobne." },
        { name: "Wersje językowe", what: "Każdy dodatkowy język (polski, angielski, ukraiński) to więcej pracy." },
        { name: "Termin", what: "Pilny termin oznacza odłożenie innych zleceń." },
        { name: "Hosting i domena", what: "Mogę je skonfigurować albo użyć tych, które już masz. Opłaty za nie ponosisz Ty." },
      ],
    },
    steps: {
      title: "Co dalej",
      items: [
        { name: "Piszesz do mnie", what: "Wystarczy kilka zdań: czego potrzebujesz i na kiedy." },
        { name: "Krótka, bezpłatna rozmowa", what: "Omawiamy szczegóły, a ja dopytuję o to, co wpływa na cenę." },
        { name: "Wycena na piśmie", what: "Zakres, cena i termin na piśmie, zanim zacznę pracę." },
        { name: "Realizacja i start", what: "Na bieżąco widzisz postępy, potem uruchamiam projekt i przekazuję Ci wszystko." },
      ],
    },
    mail: {
      subject: "Zapytanie o wycenę",
      hello: "Dzień dobry,",
      want: "proszę o wycenę:",
      bundle: "Pakiet",
      estimate: "Szacunek z cennika",
      timeline: "Zwykle trwa",
      about: "Kilka słów o projekcie:",
    },
  },
  uk: {
    title: "Скільки це коштує",
    intro: "Стартові ціни на те, про що мене питають найчастіше. Позначте, що вам потрібно, побачите орієнтовну суму й терміни, а тоді надішліть це мені. Точну ціну назву після короткого безкоштовного дзвінка.",
    groups: { build: "Щось нове", care: "Виправити, покращити, підтримувати", bundles: "Разом дешевше" },
    items: {
      website: { name: "Сайт або лендинг", what: "До 5 сторінок, охайний дизайн під ваш бізнес, працює на телефонах, швидко завантажується, базове SEO і допомога із запуском." },
      redesign: { name: "Редизайн сайту", what: "Новий вигляд сайту, який у вас уже є. Переношу вміст, сайт працює на телефонах, а старі посилання й далі працюють." },
      webapp: { name: "Вебзастосунок або MVP", what: "Перша робоча версія вашого продукту: вхід, база даних і адмінпанель для вмісту й користувачів, онлайн і готова до показу." },
      mobile: { name: "Мобільний застосунок для iOS і Android", what: "Один застосунок для обох платформ на React Native: екрани, акаунти, бекенд і допомога з публікацією в App Store і Google Play." },
      audit: { name: "Аудит і оптимізація", what: "Перевіряю швидкість, SEO і доступність, описую проблеми простими словами й виправляю найважливіші." },
      support: { name: "Щомісячна підтримка", what: "Близько 8 годин на місяць на оновлення, виправлення, дрібні зміни й новий вміст." },
      hourly: { name: "Дрібні правки, погодинно", what: "Для разових задач: помилка, новий блок, заміна тексту чи фото." },
    },
    bundles: {
      launch: { name: "Сайт + перший місяць підтримки", what: "Запускаємо сайт, а перший місяць я поруч для правок і змін." },
      refresh: { name: "Редизайн + аудит і оптимізація", what: "Новий вигляд, а ще сайт, який швидше завантажується і зручніший для всіх." },
      app: { name: "Мобільний застосунок + 2 місяці підтримки", what: "Після релізу лишаюся, щоб виправити те, що знайдуть реальні користувачі, і випускати оновлення." },
    },
    from: "від",
    perMonth: "/\u00a0міс.",
    perHour: "/\u00a0год",
    hourShort: "год",
    monthly: "Щомісяця",
    minHour: "Мінімум 1 година",
    time: "Термін",
    agreed: "узгодимо на дзвінку",
    restAgreed: "решту узгодимо на дзвінку",
    weeks: (a, b) => `${a}–${b}\u00a0${plural("uk", b, { one: "тиждень", few: "тижні", many: "тижнів" })}`,
    hours: { label: "Години", less: "Менше годин", more: "Більше годин" },
    separately: "окремо",
    together: "разом",
    addBundle: "Додати до розрахунку",
    estimate: {
      title: "Ваш розрахунок",
      empty: "Ще нічого не позначено. Виберіть, що вам потрібно, і сума з’явиться тут.",
      total: "Разом, без ПДВ",
      net: "без ПДВ",
      saving: "Разом дешевше",
      timeline: "Зазвичай триває",
      supportPlus: "Плюс підтримка",
      supportThen: "Далі підтримка, якщо захочете,",
      clear: "Очистити",
      send: "Надіслати мені e-mailом",
      write: "Написати мені",
      linkedin: "або напишіть у LinkedIn",
      fine: "Стартові ціни без ПДВ. Точну вартість назву після короткого безкоштовного дзвінка, коли зрозумію обсяг. Хостинг, домен і акаунти в магазинах застосунків ви оплачуєте окремо.",
      chosen: (n) => `Позначено: ${n}`,
      see: "Дивитися розрахунок",
    },
    factors: {
      title: "Що впливає на ціну",
      items: [
        { name: "Кількість сторінок і екранів", what: "Більше сторінок чи екранів застосунку означає більше роботи." },
        { name: "Тексти й фото", what: "Готові від вас або підготовлені мною." },
        { name: "Дизайн", what: "Ваш готовий макет або дизайн з нуля." },
        { name: "Інтеграції", what: "Оплати, редактор вмісту (CMS), e-mail, карти тощо." },
        { name: "Мови", what: "Кожна додаткова мова (українська, англійська, польська) додає роботи." },
        { name: "Терміни", what: "Терміновий дедлайн означає відкласти інші замовлення." },
        { name: "Хостинг і домен", what: "Можу все налаштувати або використати ваші. Їх оплачуєте ви." },
      ],
    },
    steps: {
      title: "Що далі",
      items: [
        { name: "Ви пишете мені", what: "Досить кількох речень: що потрібно і до коли." },
        { name: "Короткий безкоштовний дзвінок", what: "Обговорюємо деталі, я уточнюю те, що впливає на ціну." },
        { name: "Письмова пропозиція", what: "Обсяг, ціна й терміни письмово, ще до початку роботи." },
        { name: "Робота й запуск", what: "Ви бачите прогрес по ходу, потім я запускаю проєкт і передаю вам усе." },
      ],
    },
    mail: {
      subject: "Запит щодо проєкту",
      hello: "Добрий день,",
      want: "хочу дізнатися вартість:",
      bundle: "Пакет",
      estimate: "Орієнтовно за прайсом",
      timeline: "Зазвичай триває",
      about: "Кілька слів про проєкт:",
    },
  },
};
