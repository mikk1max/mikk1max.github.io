import type { Dict } from "./en";

const pl: Dict = {
  meta: {
    title: "Maksym Shepeta | Programista React i React Native",
    description:
      "Programista React i React Native z Warszawy. Tworzę aplikacje mobilne, strony i PWA od briefu do wdrożenia. Otwarty na zlecenia i pracę na etacie.",
  },
  ui: {
    skip: "Przejdź do treści",
    menu: "Menu",
    close: "Zamknij",
    theme: "Przełącz motyw jasny i ciemny",
    language: "Język",
    code: "Zobacz kod źródłowy",
    visit: "Otwórz stronę",
    openRepo: "Otwórz wydania",
    copy: "Kopiuj e-mail",
    copied: "Skopiowano",
    screenNote: "Zrzuty ekranu działającej strony",
    demoNote: "Zrzuty ekranu działającej aplikacji z danymi demo",
    viewer: {
      compare: "Porównaj jasny i ciemny motyw",
      light: "Jasny",
      dark: "Ciemny",
      prev: "Poprzedni ekran",
      next: "Następny ekran",
      screens: "Ekran {n} z {total}",
      open: "Więcej ekranów",
      pdf: "Zobacz PDF",
      online: "Zobacz online",
      close: "Zamknij podgląd",
    },
  },
  nav: {
    work: "Realizacje",
    approach: "Jak pracuję",
    services: "Usługi",
    experience: "Doświadczenie",
    contact: "Kontakt",
  },
  hero: {
    title: "Aplikacje mobilne i strony internetowe, od briefu do wdrożenia.",
    context:
      "Jestem Maksym Shepeta, programista React i React Native z Warszawy. Samodzielnie realizuję projekty dla klientów, prowadziłem zespół do 10 osób, a w Iterators rozwijam produkcyjną aplikację mobilną.",
    primary: "Napisz do mnie",
    secondary: "Zobacz realizacje",
    status: "Otwarty na zlecenia i pracę na etacie.",
    alt: {
      main: "Strona Heniczeskiej Rejonowej Administracji Państwowej, wykonana przez Maksyma Shepetę",
      a: "Strona wspólnoty Biłozerka na telefonie",
      b: "Aplikacja do frekwencji Frekwencjomat na telefonie",
      c: "Aplikacja do czasu pracy HourFlow na telefonie",
    },
  },
  work: {
    title: "Wybrane realizacje",
    intro: "Projekty, które możesz samodzielnie otworzyć i sprawdzić. Jeśli aplikacja ma tryb ciemny, przesuń suwak, żeby porównać oba motywy.",
    items: {
      genichesk: {
        name: "Heniczeska Rejonowa Administracja Państwowa",
        kicker: "Oficjalny portal administracji, 2025",
        body: "Mieszkańcy i firmy znajdują dokumenty, aktualności i usługi publiczne w jednym miejscu. Byłem jedynym programistą, od architektury i dostępności po wdrożenie, a redakcja publikuje treści w headless WordPressie.",
      },
      bilozerka: {
        name: "Wspólnota terytorialna Biłozerka",
        kicker: "Oficjalna strona wspólnoty, 2025",
        body: "Główna strona wspólnoty: lokalne aktualności, uchwały rady i usługi. Zbudowałem ją od zera na headless WordPressie i przekazałem tak, że pracownicy publikują treści bez pomocy technicznej.",
      },
      frekwencjomat: {
        name: "Frekwencjomat",
        kicker: "Aplikacja do frekwencji, 2026",
        body: "Darmowa aplikacja dla słuchaczy szkół policealnych i zaocznych: plan zjazdów, zaznaczanie obecności i frekwencja z każdego przedmiotu w godzinach i procentach. Zaprojektowałem i zbudowałem ją sam: aplikacja webowa w React (instalowalna PWA) i aplikacja iOS w React Native na jednym backendzie Supabase.",
      },
      hourflow: {
        name: "HourFlow",
        kicker: "Ewidencja godzin i zarobków, 2026",
        body: "Liczy godziny, zarobki netto i nadgodziny w okresach rozliczeniowych dla osób na umowie o pracę. Aplikacja webowa w React i aplikacja React Native (Expo) działają na jednym backendzie Supabase. Produkt, UX i kod są moje, a aktualizacje wynikają z opinii użytkowników.",
      },
      repair: {
        name: "Portal Repair & Reuse",
        kicker: "Platforma społeczna, 2025",
        body: "Platforma gospodarki obiegu zamkniętego organizacji Ecological News. Prowadziłem zespół do 10 programistów i projektantów i odpowiadałem za architekturę: backend, frontend, bazę danych i panel administracyjny.",
      },
      fitplan: {
        name: "FitPlan",
        kicker: "Aplikacja z planem treningowym, 2026",
        body: "Plan treningowy dopasowany do twojego profilu: następny trening zawsze na początku i ilustracja do każdego ćwiczenia. Offline-first: dane zapisują się na urządzeniu i synchronizują przez Supabase.",
      },
      vitadent: {
        name: "Vitadent",
        kicker: "Strona kliniki stomatologicznej, 2025–26",
        body: "Strona kliniki stomatologicznej w Warszawie z panelem administracyjnym, w którym zespół sam aktualizuje cennik, galerię i komunikaty. Wersja podglądowa jest publiczna, trwają przygotowania do startu.",
      },
    },
  },
  projects: {
    title: "Wszystkie projekty",
    intro: "Zlecenia, własne produkty i projekty edukacyjne, od najnowszych. „Przekazany” oznacza projekt ukończony i oddany, ale niedostępny publicznie.",
    labels: {
      fields: { type: "Typ", role: "Rola", stack: "Stack", status: "Status" },
      types: { website: "Strona", webapp: "Aplikacja webowa", mobile: "Aplikacja mobilna", tool: "Narzędzie" },
      roles: { sole: "Jedyny programista", lead: "Team lead", member: "Członek zespołu" },
      kinds: { client: "Zlecenia", own: "Własne produkty", study: "Projekty edukacyjne" },
      status: { live: "Działa", building: "W realizacji", delivered: "Przekazany" },
      all: "Wszystkie",
      showAll: "Pokaż wszystkie projekty ({n})",
      showLess: "Pokaż mniej",
    },
    items: {
      frekwencjomat: { name: "Frekwencjomat", text: "Kontrola frekwencji dla słuchaczy szkół policealnych i zaocznych, jako aplikacja webowa i aplikacja React Native." },
      hourflow: { name: "HourFlow", text: "Godziny pracy, nadgodziny i zarobki netto na umowie o pracę, jako aplikacja webowa i aplikacja React Native." },
      warranty: { name: "Warranty Tracker", text: "Aplikacja mobilna na paragony i gwarancje: skanowanie paragonów, historia napraw, przypomnienia i eksport." },
      cipher: { name: "Cipher Studio", text: "Narzędzia, które zamieniają scenariusze odcinków w filmy na YouTube: obrazy, lektor i gotowa paczka do publikacji." },
      foodies: { name: "Foodies", text: "Aplikacja do dzielenia się przepisami: React 19, Redux Toolkit, REST API i logowanie oparte na ciasteczkach. Projekt zespołowy z bootcampu." },
      trucks: { name: "TravelTrucks", text: "Katalog wynajmu kamperów według projektu z Figmy. Samodzielny projekt z bootcampu." },
      rental: { name: "RentalCar", text: "Katalog wynajmu samochodów według projektu z Figmy. Samodzielny projekt z bootcampu." },
      fitplan: { name: "FitPlan", text: "Plan treningowy na siłownię dopasowany do twojego profilu, działający offline." },
      vitadent: { name: "Vitadent", text: "Strona kliniki stomatologicznej z panelem do edycji cennika, galerii i komunikatów." },
      genichesk: { name: "Heniczeska administracja rejonowa", text: "Oficjalny portal rejonowej administracji państwowej na Ukrainie." },
      bilozerka: { name: "Wspólnota Biłozerka", text: "Oficjalna strona wspólnoty terytorialnej w obwodzie chersońskim." },
      repair: { name: "Portal Naprawa i Ponowne Użycie", text: "Platforma gospodarki obiegu zamkniętego dla organizacji Ecological News, tworzona przez zespół do 10 osób, który prowadziłem." },
      b2bTrade: { name: "Strona B2B: handel hurtowy", text: "Strona firmowa amerykańskiej firmy handlu hurtowego, zbudowana od zera we współpracy z klientem. Dane klienta są poufne." },
      b2bFinance: { name: "Strona B2B: finansowanie handlu", text: "Strona firmowa amerykańskiej firmy z branży finansowania handlu, od briefu do startu. Dane klienta są poufne." },
      rent: { name: "RENT & WEAR", text: "Aplikacja do wypożyczania ubrań w React Native i Firebase, wydana jako build na Androida. Projekt edukacyjny." },
      cv: { name: "CV Generator", text: "Aplikacja MERN do tworzenia CV z uwierzytelnianiem JWT. Projekt uczelniany." },
      spendy: { name: "Spendy: Money Guard", text: "Aplikacja do kontroli finansów ze stanem w Redux i walidacją formularzy. Projekt zespołowy z bootcampu." },
      yachtjet: { name: "YachtJet", text: "Landing page czarteru jachtów. Projekt edukacyjny, w którym byłem team leadem." },
      neoblocks: { name: "Neo Blocks", text: "Gra logiczna z klockami na iPhone’a: przeciąganie elementów, punktacja, motywy i interfejs w stylu liquid glass, pokryta testami jednostkowymi." },
      energy: { name: "Your Energy", text: "Aplikacja fitness: ćwiczenia według mięśni, partii ciała lub sprzętu, ulubione i oceny treningów. Projekt zespołowy z bootcampu." },
      english: { name: "English Excellence", text: "Landing page szkoły angielskiego z cennikiem, nauczycielami i formularzem zgłoszeniowym. Projekt zespołowy z bootcampu." },
      addressbook: { name: "Address Book", text: "Konsolowa aplikacja w Pythonie do kontaktów i notatek, instalowana jako polecenie. Projekt zespołowy z bootcampu." },
      laravel: { name: "Game Store", text: "Sklep internetowy z grami i czatem między użytkownikami, w Laravelu i MySQL. Projekt uczelniany." },
      swift: { name: "Travel Planner", text: "Aplikacja iOS w Swifcie, która zapisuje podróże i ulubione miejsca w Core Data. Projekt edukacyjny." },
      lloyd: { name: "Portfolio Lloyda Jeffersona", text: "Portfolio programisty według projektu z Figmy: slider opinii, akordeon FAQ i przełącznik trybu ciemnego. Projekt zespołowy z bootcampu." },
    },
  },
  approach: {
    title: "Samodzielnie albo w twoim zespole.",
    intro: "Cztery role, w których pracowałem. Wybierz tę, której potrzebuje twój projekt.",
    proofLabel: "Przykłady",
    roles: [
      {
        name: "Jedyny programista",
        text: "Jedna osoba kontaktowa od briefu do wdrożenia: wymagania, architektura, wykonanie, dostępność, publikacja i przekazanie.",
        proof: "Administracja w Heniczesku, wspólnota Biłozerka, dwie strony B2B z USA",
      },
      {
        name: "Team lead",
        text: "Prowadziłem do 10 programistów i projektantów przy platformie z publiczną stroną i panelem administracyjnym. Odpowiadałem za decyzje techniczne, koordynację i dowiezienie projektu.",
        proof: "Portal Naprawa i Ponowne Użycie, YachtJet",
      },
      {
        name: "Twórca produktu",
        text: "Zaczynam od prawdziwego problemu, projektuję funkcje i UX, piszę kod, a potem rozwijam produkt na podstawie opinii użytkowników.",
        proof: "HourFlow, Frekwencjomat, FitPlan",
      },
      {
        name: "Członek zespołu",
        text: "W zespole agile dostarczam funkcje w produkcyjnej aplikacji React Native, współpracuję z seniorami i trzymam się zespołowych standardów code review.",
        proof: "Iterators Mobile",
      },
    ],
  },
  services: {
    title: "Co mogę dla ciebie zrobić",
    items: [
      {
        name: "Aplikacje mobilne",
        text: "Jedna aplikacja na iOS i Androida zamiast dwóch osobnych. Pracuję w React Native i Expo, podłączam Firebase lub Supabase i przygotowuję buildy wydaniowe w EAS.",
        tags: ["React Native", "Expo", "Firebase", "Supabase"],
      },
      {
        name: "Strony i portale",
        text: "Strony firmowe, portale instytucji i landing pages: szybkie, dostępne i łatwe do znalezienia. Przy dużej ilości treści używam headless WordPressa, żeby redakcja pracowała w znanym panelu.",
        tags: ["React", "Next.js", "WordPress", "Dostępność"],
      },
      {
        name: "Aplikacje webowe i PWA",
        text: "Panele, narzędzia administracyjne i wewnętrzne dla twojego zespołu: logowanie, role i baza danych, instalacja jak aplikacja i tryb offline tam, gdzie ma to sens.",
        tags: ["TypeScript", "PWA", "MongoDB", "Supabase"],
      },
      {
        name: "Czyste przekazanie",
        text: "Bez uzależnienia ode mnie: przejrzysta struktura, typowany kod i pisemne notatki pozwalają twojemu zespołowi lub kolejnemu programiście przejąć projekt.",
        tags: ["Dokumentacja", "Git", "Code review"],
      },
    ],
  },
  experience: {
    title: "Doświadczenie",
    items: [
      {
        role: "React Native Developer",
        org: "Iterators Mobile",
        when: "od gru 2025",
        where: "Warszawa, hybrydowo",
        text: "Rozwijam funkcje produkcyjnej, wieloplatformowej aplikacji mobilnej w zespole agile. Pracuję z seniorami i trzymam się zespołowych standardów code review i jakości.",
      },
      {
        role: "React Developer, freelance",
        org: "Działalność własna",
        when: "od maja 2025",
        where: "Polska, zdalnie",
        text: "Samodzielnie prowadzę projekty klientów od pierwszej rozmowy do wdrożenia. Dotąd: dwa portale instytucji publicznych, strona kliniki z panelem administracyjnym, dwie strony dla firm B2B z USA i aplikacja mobilna.",
      },
      {
        role: "Full Stack Web Developer i Team Lead",
        org: "NGO Ecological News",
        when: "lut do paź 2025",
        where: "Ukraina, zdalnie",
        text: "Prowadziłem do 10 programistów i projektantów przy Repair & Reuse Center, platformie gospodarki obiegu zamkniętego. Odpowiadałem za architekturę backendu, frontendu, bazy danych i panelu administracyjnego oraz za koordynację i dowiezienie projektu.",
      },
    ],
  },
  stack: {
    title: "Narzędzia, z którymi pracuję",
    hint: "Wybierz narzędzie, żeby zobaczyć projekty, w których go użyłem.",
    pick: "Wybierz narzędzie: liczba pokazuje, w ilu projektach go używam.",
    usedIn: " pojawia się w: ",
    groups: {
      mobile: "Mobile",
      web: "Web",
      state: "Stan aplikacji",
      data: "Backend i dane",
      tools: "Narzędzia",
    },
  },
  proof: {
    title: "Rekomendacje",
    items: [
      {
        name: "Nataliya Pasenko",
        role: "Dyrektorka, Center for Electronic Government",
        relation: "Klientka",
        quote: "Dzięki Twojej wiedzy technicznej, przemyślanym rozwiązaniom i dbałości o jakość mamy teraz funkcjonalną, przyjazną i niezawodną platformę cyfrową.",
        text: "Twoja praca stała się fundamentem, dzięki któremu nasze pomysły są dostępne, a nasz przekaz widoczny. Dziękujemy za profesjonalizm, wsparcie i udział w tym ważnym kroku ku bardziej zrównoważonej przyszłości.",
      },
      {
        name: "Veronika Karpina",
        role: "Frontend Developer",
        relation: "Ten sam zespół",
        quote: "Łączy dużą wiedzę techniczną z umiejętnością inspirowania i prowadzenia zespołu. Chętnie znów bym z nim pracowała.",
        text: "Maksym był technicznym team leadem w naszym wspólnym projekcie. Jest bardzo odpowiedzialny, dokładny, proaktywny i świetnie rozwiązuje problemy. Zbudował architekturę backendu, frontendu, bazy danych i panelu admina, a współpraca z nim była płynna i skuteczna.",
      },
      {
        name: "Eduard Parkhomenko",
        role: "Senior Frontend Developer, React i React Native",
        relation: "Ten sam zespół, razem uczyliśmy się w GoIT",
        quote: "Okazał się odpowiedzialnym i technicznie kompetentnym specjalistą, który sprawnie wykonywał zadania i wspierał zespół.",
        text: "Max pomógł nam uporządkować pracę z Gitem: wyjaśnił zasady dobrych commitów, strukturę branchy i scalanie zmian. Regularnie sprawdzał też wydajność w webpage.speed.dev i proponował, jak poprawić szybkość i jakość. Polecam go jako wykwalifikowanego specjalistę na stanowiska programistyczne i w zarządzaniu projektami.",
      },
    ],
  },
  education: {
    title: "Edukacja",
    universities: {
      title: "Uczelnie",
      items: [
        { id: "neoversity", name: "Neoversity / WOOLF", detail: "Computer Software Engineering, magister", when: "2025 do 2027" },
        { id: "lut", name: "Politechnika Lubelska", detail: "Informatyka, inżynier", when: "2021 do 2025" },
        {
          id: "kai",
          name: "Kijowski Instytut Lotnictwa",
          detail: "Cyberbezpieczeństwo, Computer and Software Engineering, licencjat",
          when: "2021 do 2022",
          moved: "Przeniosłem się do Lublina w 2022",
        },
      ],
    },
    certificates: {
      title: "Certyfikaty i kursy",
      items: [
        { id: "google-ai", name: "Google AI Professional Certificate", detail: "Google", when: "wrz 2026" },
        { id: "nawa-b2", name: "Polski, CEFR B2", detail: "Państwowa Komisja ds. Poświadczania Znajomości Języka Polskiego jako Obcego", when: "lip 2026" },
        { id: "princeton-b2", name: "Angielski, CEFR B2", detail: "Princeton Language Academy", when: "gru 2025" },
        { id: "goit", name: "Full Stack JS Developer", detail: "GoIT", when: "maj 2025" },
        { id: "it-elit", name: "Podstawy tworzenia stron internetowych", detail: "IT-Elit", when: "sty 2018" },
      ],
    },
  },
  languages: {
    title: "Języki",
    items: [
      { name: "Polski", level: "Zawodowy, B2-C1" },
      { name: "Angielski", level: "Średnio zaawansowany wyższy, B2" },
      { name: "Ukraiński", level: "Ojczysty" },
      { name: "Rosyjski", level: "Biegły" },
    ],
  },
  awards: {
    title: "Nagroda i publikacja",
    items: [
      { id: "award-komora", kind: "Nagroda", name: "Certificate of Appreciation", detail: "Spilna Komora | Ecological News", when: "wrz 2025" },
      {
        id: "pub-auth",
        kind: "Publikacja",
        name: "„Authentication Technologies in Our Lives”",
        detail: "Challenges of Science Today, Narodowy Uniwersytet Lotniczy",
        when: "maj 2022",
      },
    ],
  },
  packages: {
    title: "Zacznijmy projekt",
    intro: "Wybierz najbliższą opcję i napisz do mnie. Wycenę podaję po krótkiej rozmowie, gdy zakres jest jasny.",
    quote: "Wycena po krótkiej rozmowie",
    ask: "Poproś o wycenę",
    subject: "Projekt",
    items: {
      website: {
        name: "Strona internetowa",
        for: "Strony firmowe, portale i landing pages",
        points: ["Responsywne wykonanie według twojego projektu lub mojego układu", "Dostępny, szybki kod przyjazny wyszukiwarkom", "Panel do samodzielnej edycji treści: headless WordPress lub własny panel administracyjny", "Wdrożenie i czyste przekazanie"],
      },
      webapp: {
        name: "Aplikacja webowa",
        for: "Panele, narzędzia wewnętrzne i instalowalne PWA",
        points: ["Logowanie, role i panel administratora", "Baza danych i API: Supabase, Node.js lub MongoDB", "Praca offline tam, gdzie ma to sens", "Wdrożenie i dokumentacja"],
      },
      mobile: {
        name: "Aplikacja mobilna",
        for: "iOS i Android z jednego kodu",
        points: ["React Native i Expo", "Backend na Firebase lub Supabase", "Buildy wydaniowe w EAS", "Wsparcie przy publikacji w sklepach"],
      },
      team: {
        name: "Dołączam do zespołu",
        for: "Na część etatu lub pełny etat, w twoim produkcie",
        points: ["Funkcje w twoim kodzie React lub React Native", "Code review i praktyki agile", "Jasna komunikacja pisemna po angielsku, polsku lub ukraińsku", "Notatki z przekazania do wszystkiego, nad czym pracuję"],
      },
    },
  },
  contact: {
    title: "Zbudujmy coś, z czego ludzie będą korzystać.",
    text: "Napisz, czego potrzebujesz: aplikacji mobilnej, strony albo produktu, który jest na razie pomysłem. Na początek wystarczy kilka zdań.",
    email: "E-mail",
    linkedin: "LinkedIn",
    location: "Mieszkam w Warszawie, chętnie pracuję zdalnie. Współpracowałem z klientami z Polski, Ukrainy i USA.",
  },
  footer: {
    rights: "© 2026 Maksym Shepeta",
    built: "Zbudowane w Next.js. Krój: Onest.",
    top: "Do góry",
  },
};

export default pl;
