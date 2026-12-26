import type { Lang } from "@/content/site";
import type { RowId } from "./prices";

// Every word of the pricing section, in three languages. The numbers live in ./prices.ts.
type Text = {
  title: string;
  intro: string;
  from: string;
  perHour: string;
  time: string;
  ask: string;
  askAbout: string;
  note: string;
  factors: string;
  write: string;
  linkedin: string;
  rows: Record<RowId, { name: string; what: string; time: string }>;
  mail: { subject: string; hello: string; about: string; body: string };
};

export const text: Record<Lang, Text> = {
  en: {
    title: "What it costs",
    intro:
      "Starting prices for the work I am asked for most. The exact price comes after a short free call.",
    from: "from",
    perHour: "/ hour",
    time: "Usual time",
    ask: "Ask for a quote",
    askAbout: "Ask about this",
    note: "Prices are net. Hosting, domain and app store accounts are paid separately.",
    factors:
      "The price moves with the number of pages or screens, integrations, whether you supply content and design, and the deadline.",
    write: "Write to me",
    linkedin: "LinkedIn",
    rows: {
      website: {
        name: "Website or landing page",
        what: "A clean layout for your business, up to 5 pages, fast, works on phones, basic SEO and help with the launch.",
        time: "1 to 2 weeks",
      },
      redesign: {
        name: "Website redesign",
        what: "A new look for the site you have. Your content moves over and old links keep working.",
        time: "1 to 3 weeks",
      },
      webapp: {
        name: "Web app or MVP",
        what: "Sign-in, a database, an admin panel and the screens your users need. Installable like an app when it makes sense.",
        time: "4 to 8 weeks",
      },
      mobile: {
        name: "Mobile app",
        what: "One app for iOS and Android: design, build, store release and the first fixes after launch.",
        time: "6 to 12 weeks",
      },
      support: {
        name: "Support and small fixes",
        what: "Changes, bug fixes, speed and accessibility work on a site or app you already have. Monthly packages are possible.",
        time: "As needed",
      },
    },
    mail: {
      subject: "Quote request",
      hello: "Hello Maksym,",
      about: "I am interested in",
      body: "A few words about my project:",
    },
  },
  pl: {
    title: "Ile to kosztuje",
    intro:
      "Ceny startowe za prace, o które pytają mnie najczęściej. Dokładną wycenę podam po krótkiej, bezpłatnej rozmowie.",
    from: "od",
    perHour: "/ godz.",
    time: "Zwykle",
    ask: "Poproś o wycenę",
    askAbout: "Zapytaj o to",
    note: "Ceny netto. Hosting, domena i konta w sklepach z aplikacjami są po stronie klienta.",
    factors:
      "Cena zależy od liczby podstron lub ekranów, integracji, tego, czy dostarczasz treści i projekt, oraz terminu.",
    write: "Napisz do mnie",
    linkedin: "LinkedIn",
    rows: {
      website: {
        name: "Strona lub landing page",
        what: "Przejrzysty układ dla Twojej firmy, do 5 podstron, szybki, działa na telefonach, podstawowe SEO i pomoc przy uruchomieniu.",
        time: "1 do 2 tygodni",
      },
      redesign: {
        name: "Redesign strony",
        what: "Nowy wygląd istniejącej strony. Treści przechodzą, a stare linki dalej działają.",
        time: "1 do 3 tygodni",
      },
      webapp: {
        name: "Aplikacja webowa lub MVP",
        what: "Logowanie, baza danych, panel administracyjny i ekrany, których potrzebują użytkownicy. W razie potrzeby instalowalna jak aplikacja.",
        time: "4 do 8 tygodni",
      },
      mobile: {
        name: "Aplikacja mobilna",
        what: "Jedna aplikacja na iOS i Androida: projekt, wykonanie, publikacja w sklepach i pierwsze poprawki po starcie.",
        time: "6 do 12 tygodni",
      },
      support: {
        name: "Wsparcie i drobne poprawki",
        what: "Zmiany, poprawki błędów, szybkość i dostępność istniejącej strony lub aplikacji. Możliwe pakiety miesięczne.",
        time: "Według potrzeb",
      },
    },
    mail: {
      subject: "Zapytanie o wycenę",
      hello: "Dzień dobry,",
      about: "Interesuje mnie",
      body: "Kilka słów o moim projekcie:",
    },
  },
  uk: {
    title: "Скільки це коштує",
    intro:
      "Стартові ціни на роботи, про які мене питають найчастіше. Точну ціну назву після короткої безкоштовної розмови.",
    from: "від",
    perHour: "/ год",
    time: "Зазвичай",
    ask: "Запитати вартість",
    askAbout: "Запитати про це",
    note: "Ціни без ПДВ. Хостинг, домен і акаунти в магазинах застосунків оплачуються окремо.",
    factors:
      "Ціна залежить від кількості сторінок або екранів, інтеграцій, того, чи надаєте ви контент і дизайн, та від терміну.",
    write: "Написати мені",
    linkedin: "LinkedIn",
    rows: {
      website: {
        name: "Сайт або лендінг",
        what: "Чітка структура для вашого бізнесу, до 5 сторінок, швидкий, працює на телефонах, базове SEO і допомога із запуском.",
        time: "1 до 2 тижнів",
      },
      redesign: {
        name: "Редизайн сайту",
        what: "Новий вигляд наявного сайту. Контент переноситься, а старі посилання працюють.",
        time: "1 до 3 тижнів",
      },
      webapp: {
        name: "Вебзастосунок або MVP",
        what: "Вхід, база даних, панель адміністратора й екрани, потрібні користувачам. За потреби встановлюється як застосунок.",
        time: "4 до 8 тижнів",
      },
      mobile: {
        name: "Мобільний застосунок",
        what: "Один застосунок для iOS і Android: дизайн, розробка, публікація в магазинах і перші виправлення після запуску.",
        time: "6 до 12 тижнів",
      },
      support: {
        name: "Підтримка і дрібні правки",
        what: "Зміни, виправлення помилок, швидкість і доступність наявного сайту чи застосунку. Можливі місячні пакети.",
        time: "За потреби",
      },
    },
    mail: {
      subject: "Запит на вартість",
      hello: "Вітаю,",
      about: "Мене цікавить",
      body: "Кілька слів про мій проєкт:",
    },
  },
};
