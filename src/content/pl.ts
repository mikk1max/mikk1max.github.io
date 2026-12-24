import type { Dict } from "./en";

const pl: Dict = {
  meta: {
    title: "Maksym Shepeta | Programista React i React Native",
    description:
      "Programista React i React Native z Warszawy. Aplikacje mobilne, strony dla klientów i PWA, od pomysłu do wdrożenia. Otwarty na zlecenia i pracę na etacie.",
  },
  ui: {
    skip: "Przejdź do treści",
    menu: "Menu",
    close: "Zamknij",
    theme: "Przełącz motyw jasny i ciemny",
    language: "Język",
    visit: "Otwórz stronę",
    openRepo: "Otwórz wydania",
    copy: "Kopiuj e-mail",
    copied: "Skopiowano",
    soon: "W budowie",
    privateWork: "Prace dla klientów, niepubliczne",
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
      scan: "Zobacz dokument",
      close: "Zamknij podgląd",
    },
  },
  nav: {
    work: "Prace",
    approach: "Jak pracuję",
    services: "Usługi",
    experience: "Doświadczenie",
    contact: "Kontakt",
  },
  hero: {
    title: "Aplikacje mobilne i strony, od pomysłu do wdrożenia.",
    context:
      "Jestem Maksym Shepeta, programista React i React Native z Warszawy. Pracuję samodzielnie z klientami, prowadzę małe zespoły i piszę kod produktowy w Iterators.",
    primary: "Napisz do mnie",
    secondary: "Zobacz prace",
    status: "Otwarty na zlecenia i pracę na etacie.",
    alt: {
      main: "Strona Heniczeskiej Rejonowej Administracji Państwowej, wykonana przez Maksyma Shepetę",
      a: "Strona wspólnoty Biłozerka na telefonie",
      b: "Aplikacja do frekwencji Frekwencjomat na telefonie",
      c: "Aplikacja do czasu pracy HourFlow na telefonie",
    },
  },
  work: {
    title: "Wybrane prace",
    intro: "Kilka projektów, które możesz otworzyć i sprawdzić. Tam, gdzie produkt ma tryb ciemny, przesuń suwak, żeby porównać oba motywy.",
    items: {
      genichesk: {
        name: "Heniczeska Rejonowa Administracja Państwowa",
        kicker: "Oficjalny portal administracji, 2025",
        body: "Mieszkańcy i firmy znajdują dokumenty, wiadomości i usługi w jednym miejscu. Byłem jedynym programistą: architektura, wdrożenie, dostępność i publikacja.",
        role: "Jedyny programista",
      },
      bilozerka: {
        name: "Wspólnota terytorialna Biłozerka",
        kicker: "Oficjalna strona wspólnoty, 2025",
        body: "Główna wizytówka cyfrowa wspólnoty: lokalne wiadomości, decyzje rady i usługi. Zbudowana od zera i przekazana tak, żeby zespół klienta zarządzał treścią bez wiedzy technicznej.",
        role: "Jedyny programista",
      },
      frekwencjomat: {
        name: "Frekwencjomat",
        kicker: "Aplikacja do frekwencji, 2026",
        body: "Darmowa aplikacja dla słuchaczy szkół policealnych i zaocznych: plan zjazdów, zaznaczanie obecności i frekwencja z każdego przedmiotu w godzinach i procentach. Wersja webowa działa.",
        role: "Aplikacja webowa",
      },
      hourflow: {
        name: "HourFlow",
        kicker: "Ewidencja godzin i zarobków, 2026",
        body: "Dla osób na polskich umowach o pracę, które mają kłopot ze śledzeniem godzin, zarobków netto i nadgodzin w okresach rozliczeniowych. Produkt, UX, kod i wdrożenie to moja praca, a aplikację rozwijam na podstawie opinii użytkowników.",
        role: "Własny produkt",
      },
      fitplan: {
        name: "FitPlan",
        kicker: "Aplikacja z planem treningowym, 2026",
        body: "Plan treningowy z twojego profilu: następny trening zawsze na wierzchu i rysunek do każdego ćwiczenia. Instaluje się jak aplikacja, działa offline i synchronizuje się przez Supabase.",
        role: "Własny produkt",
      },
      vitadent: {
        name: "Vitadent",
        kicker: "Strona kliniki stomatologicznej, 2025–26",
        body: "Strona warszawskiej kliniki stomatologicznej z panelem administracyjnym, dzięki któremu zespół kliniki sam edytuje cennik, galerię i komunikaty. Podgląd jest publiczny, a start jest w przygotowaniu.",
        role: "Jedyny programista",
      },
    },
  },
  projects: {
    title: "Wszystkie projekty",
    intro: "Zlecenia, własne produkty i projekty zespołowe.",
    items: {
      frekwencjomat: { name: "Frekwencjomat", role: "Aplikacja webowa", text: "Śledzenie frekwencji dla słuchaczy szkół zaocznych." },
      hourflow: { name: "HourFlow", role: "Własny produkt", text: "Godziny pracy, nadgodziny i zarobki netto w jednej aplikacji do zainstalowania." },
      warranty: { name: "Warranty Tracker", role: "Własny produkt", text: "Aplikacja mobilna trzymająca paragony i gwarancje w jednym miejscu: skanowanie paragonów, historia napraw, przypomnienia i eksport. W trakcie tworzenia." },
      cipher: { name: "Cipher Studio", role: "Własne narzędzia", text: "Narzędzia do produkcji filmów na YouTube ze scenariuszy odcinków: obrazy, lektor i paczka do publikacji. Prywatne repozytorium." },
      foodies: { name: "Foodies", role: "Front-end, zespół 8 osób", text: "Aplikacja do dzielenia się przepisami, zrobiona przez zespół z bootcampu: React 19, Redux Toolkit, REST API i logowanie na ciasteczkach." },
      trucks: { name: "TravelTrucks", role: "Projekt kursowy", text: "Katalog wynajmu kamperów według projektu z Figmy, zrobiony na bootcampie GoIT." },
      rental: { name: "RentalCar", role: "Projekt kursowy", text: "Katalog wynajmu samochodów według projektu z Figmy, zrobiony na bootcampie GoIT." },
      fitplan: { name: "FitPlan", role: "Własny produkt", text: "Plan treningowy na siłownię z twojego profilu, działający offline. W trakcie tworzenia." },
      vitadent: { name: "Vitadent", role: "Jedyny programista", text: "Strona kliniki stomatologicznej z panelem do zarządzania treścią. Wkrótce online." },
      genichesk: { name: "Heniczeska administracja rejonowa", role: "Jedyny programista", text: "Oficjalny portal rejonowej administracji państwowej na Ukrainie." },
      bilozerka: { name: "Wspólnota Biłozerka", role: "Jedyny programista", text: "Oficjalna strona wspólnoty terytorialnej w obwodzie chersońskim." },
      repair: { name: "Portal Naprawa i Ponowne Użycie", role: "Team lead", text: "Platforma gospodarki obiegu zamkniętego dla NGO Ecological News, zespół do 10 osób." },
      b2bTrade: { name: "Strona B2B: handel hurtowy", role: "Jedyny programista", text: "Strona firmowa amerykańskiego przedsiębiorstwa handlu hurtowego, zrobiona od zera razem z klientem. Klient jest poufny." },
      b2bFinance: { name: "Strona B2B: finansowanie handlu", role: "Jedyny programista", text: "Strona firmowa amerykańskiej firmy z finansowania handlu, od briefu do startu. Klient jest poufny." },
      rent: { name: "RENT & WEAR", role: "Praca inżynierska", text: "Aplikacja do wypożyczania ubrań w React Native i Firebase, wydana jako wersja na Androida." },
      cv: { name: "CV Generator", role: "Full-stack", text: "Aplikacja MERN z uwierzytelnianiem JWT, projekt uczelniany." },
      spendy: { name: "Spendy: Money Guard", role: "Front-end, projekt zespołowy", text: "Aplikacja do finansów ze stanem w Redux i walidowanymi formularzami, zrobiona przez zespół z bootcampu." },
      yachtjet: { name: "YachtJet", role: "Team lead", text: "Strona czarteru jachtów, prowadzona jako lider techniczny." },
    },
  },
  approach: {
    title: "Jeden programista albo część twojego zespołu.",
    intro: "Pracowałem w czterech rolach. Wybierz tę, która pasuje do twojego projektu.",
    roles: [
      {
        name: "Jedyny programista",
        text: "Jedna osoba do rozmowy. Biorę brief i prowadzę do wdrożenia: wymagania, architektura, wykonanie, dostępność, publikacja i przekazanie.",
        proof: "Administracja w Heniczesku, wspólnota Biłozerka, dwie strony B2B z USA",
      },
      {
        name: "Team lead",
        text: "Prowadziłem do 10 programistów i projektantów przy platformie z publiczną stroną i panelem administratora: decyzje techniczne, koordynacja i dostarczenie.",
        proof: "Portal Naprawa i Ponowne Użycie, YachtJet",
      },
      {
        name: "Twórca produktu",
        text: "Zaczynam od prawdziwego problemu, projektuję funkcje i UX, piszę kod, a potem poprawiam na podstawie opinii.",
        proof: "HourFlow, Frekwencjomat, FitPlan",
      },
      {
        name: "Członek zespołu",
        text: "W zespole agile dostarczam funkcje produkcyjnej aplikacji React Native, współpracuję z seniorami i trzymam standard code review.",
        proof: "Iterators Mobile",
      },
    ],
  },
  services: {
    title: "Do czego możesz mnie zatrudnić",
    items: [
      {
        name: "Aplikacje mobilne",
        text: "Aplikacje w React Native i Expo na iOS i Androida: interfejs, nawigacja, integracja z backendem w Firebase lub Supabase i buildy wydaniowe w EAS.",
        tags: ["React Native", "Expo", "Firebase", "Supabase"],
      },
      {
        name: "Strony i portale",
        text: "Strony firmowe, portale instytucji i landing pages w React i Next.js. Przy dużej ilości treści używam headless WordPressa, żeby redaktorzy pracowali w znanym panelu.",
        tags: ["React", "Next.js", "WordPress", "Dostępność"],
      },
      {
        name: "Aplikacje webowe i PWA",
        text: "Panele, narzędzia administracyjne i aplikacje do zainstalowania z logowaniem, bazą danych i trybem offline tam, gdzie ma to sens.",
        tags: ["TypeScript", "PWA", "MongoDB", "Supabase"],
      },
      {
        name: "Czyste przekazanie",
        text: "Kod o przejrzystej strukturze, łatwy do przejęcia, żeby twój zespół prowadził produkt beze mnie.",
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
        text: "Rozwijam funkcje produkcyjnej aplikacji mobilnej w zespole agile. Pracuję obok seniorów i trzymam się standardów code review oraz jakości przyjętych w zespole.",
      },
      {
        role: "React Developer, freelance",
        org: "Działalność własna",
        when: "od maj 2025",
        where: "Polska, zdalnie",
        text: "Prowadzę klientów od pierwszej rozmowy do publikacji, samodzielnie. Dotąd: dwa portale administracji, strona kliniki z panelem administratora, dwie strony dla firm B2B z USA i aplikacja mobilna.",
      },
      {
        role: "Full Stack Web Developer i Team Lead",
        org: "NGO Ecological News",
        when: "lut do paź 2025",
        where: "Ukraina, zdalnie",
        text: "Prowadziłem do 10 programistów i projektantów przy Repair & Reuse Center, platformie gospodarki obiegu zamkniętego. Odpowiadałem za architekturę backendu, frontendu, bazy i panelu administratora oraz za koordynację i dowożenie.",
      },
    ],
  },
  stack: {
    title: "Narzędzia, z którymi pracuję",
    groups: {
      mobile: "Mobile",
      web: "Web",
      state: "Stan aplikacji",
      data: "Backend i dane",
      tools: "Narzędzia",
    },
  },
  proof: {
    title: "Co mówią o mnie inni",
    note: "Streszczenia rekomendacji z LinkedIn.",
    items: [
      {
        name: "Nataliya Pasenko",
        role: "Dyrektorka, Center for Electronic Government",
        relation: "Klientka",
        text: "Podziękowała za stronę projektu: działa, jest przyjazna i niezawodna. Te same słowa znajdują się w Certyfikacie uznania od Spilna Komora | Ecological News (wrzesień 2025).",
      },
      {
        name: "Veronika Karpina",
        role: "Junior Front-end Developer",
        relation: "Ten sam zespół",
        text: "Opisuje mnie jako dobrego technicznego team leada: architektura backendu, frontendu, bazy i panelu admina, jasna komunikacja i przywództwo.",
      },
      {
        name: "Eduard Parkhomenko",
        role: "Senior Frontend Developer, React i React Native",
        relation: "Wspólna nauka w GoIT",
        text: "Podkreśla odpowiedzialność, pomoc zespołowi w pracy z Gitem i dbanie o wydajność. Poleca mnie do ról programistycznych i project managementu.",
      },
    ],
  },
  education: {
    title: "Edukacja",
    universities: {
      title: "Uczelnie",
      items: [
        { id: "neoversity", name: "Neoversity / WOOLF", detail: "Magister, Computer Software Engineering", when: "2025 do 2027" },
        { id: "lut", name: "Politechnika Lubelska", detail: "Inżynier, Computer Software Engineering, ocena 4,5 z 5", when: "2021 do 2025" },
        {
          id: "kai",
          name: "Kijowski Instytut Lotnictwa",
          detail: "Cyberbezpieczeństwo, studia licencjackie w języku angielskim",
          when: "2021 do 2022",
          moved: "Przeniosłem się do Lublina w 2022",
        },
      ],
    },
    certificates: {
      title: "Certyfikaty i kursy",
      items: [
        { id: "google-ai", name: "Google AI Professional Certificate", detail: "Google", when: "wrz 2026" },
        { id: "princeton-b2", name: "Angielski CEFR B2, wynik Very Good", detail: "Princeton Language Academy, 30 godzin", when: "gru 2025" },
        { id: "goit", name: "Full Stack JS Developer", detail: "GoIT: HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, Git", when: "maj 2025" },
        { id: "it-elit", name: "Podstawy tworzenia stron internetowych", detail: "IT-Elit: HTML i CSS", when: "sty 2018" },
      ],
    },
  },
  languages: {
    title: "Języki",
    items: [
      { name: "Polski", level: "Zawodowy" },
      { name: "Angielski", level: "B2, egzamin w grudniu 2025" },
      { name: "Ukraiński", level: "Ojczysty" },
    ],
  },
  recognition: {
    title: "Publikacje i nagrody",
    publications: {
      title: "Publikacje",
      items: [
        {
          id: "pub-auth",
          name: "„Authentication Technologies in Our Lives”",
          detail: "Konferencja „Challenges of Science Today”, Narodowy Uniwersytet Lotniczy, Kijów",
          when: "maj 2022",
        },
      ],
    },
    awards: {
      title: "Nagrody",
      items: [
        { id: "award-komora", name: "Certificate of Appreciation", detail: "Spilna Komora | Ecological News, za budowę strony projektu", when: "wrz 2025" },
      ],
    },
  },
  packages: {
    title: "Jak możemy pracować razem",
    intro: "Wybierz punkt startowy. Dokładną wycenę podaję po krótkiej rozmowie, bo o cenie decyduje zakres.",
    quote: "Wycena po krótkiej rozmowie",
    ask: "Poproś o wycenę",
    subject: "Projekt",
    items: {
      website: {
        name: "Strona internetowa",
        for: "Strony firmowe, portale i landing page",
        points: ["Responsywne wykonanie z Twojego projektu lub mojego układu", "Dostępny, szybki kod przyjazny wyszukiwarkom", "Panel treści do samodzielnej edycji: headless WordPress lub własny admin", "Wdrożenie i czyste przekazanie"],
      },
      webapp: {
        name: "Aplikacja webowa",
        for: "Panele, narzędzia wewnętrzne i instalowalne PWA",
        points: ["Logowanie, role i panel administratora", "Baza i API: Supabase, Node.js lub MongoDB", "Praca offline tam, gdzie ma to sens", "Wdrożenie i dokumentacja"],
      },
      mobile: {
        name: "Aplikacja mobilna",
        for: "iOS i Android z jednego kodu",
        points: ["React Native i Expo", "Backend na Firebase lub Supabase", "Buildy wydaniowe w EAS", "Pomoc do publikacji w sklepach"],
      },
      team: {
        name: "Dołączam do zespołu",
        for: "Na część lub pełen etat, w Twoim produkcie",
        points: ["Funkcje w Twoim kodzie React lub React Native", "Code review i rutyny agile", "Jasna komunikacja pisemna po angielsku, polsku lub ukraińsku", "Notatki przekazania do wszystkiego, czego dotknę"],
      },
    },
  },
  contact: {
    title: "Zbudujmy coś, z czego ludzie korzystają.",
    text: "Napisz, czego potrzebujesz: aplikacji mobilnej, strony albo produktu, który jest jeszcze pomysłem.",
    email: "E-mail",
    linkedin: "LinkedIn",
    location: "Warszawa, Polska. Chętnie zdalnie. Pracowałem z klientami z Ukrainy i USA.",
  },
  footer: {
    rights: "© 2026 Maksym Shepeta",
    built: "Zbudowane w Next.js. Krój: Onest.",
    top: "Do góry",
  },
};

export default pl;
