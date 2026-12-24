const en = {
  meta: {
    title: "Maksym Shepeta | React & React Native developer",
    description:
      "React and React Native developer in Warsaw. Mobile apps, client websites and PWAs, built end to end. Open to client projects and a full-time role.",
  },
  ui: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    theme: "Toggle light and dark theme",
    language: "Language",
    visit: "Open live site",
    openRepo: "Open releases",
    copy: "Copy email",
    copied: "Copied",
    soon: "In development",
    privateWork: "Private client work",
    screenNote: "Screenshots of the live site",
    demoNote: "Screenshots of the live app with demo data",
    viewer: {
      compare: "Compare light and dark",
      light: "Light",
      dark: "Dark",
      prev: "Previous screen",
      next: "Next screen",
      screens: "Screen {n} of {total}",
      open: "More screens",
      close: "Close preview",
    },
  },
  nav: {
    work: "Work",
    approach: "How I work",
    services: "Services",
    experience: "Experience",
    contact: "Contact",
  },
  hero: {
    title: "Mobile apps and websites, built end to end.",
    context:
      "I’m Maksym Shepeta, a React and React Native developer in Warsaw. I work solo with clients, lead small teams, and ship product code at Iterators.",
    primary: "Write to me",
    secondary: "See the work",
    status: "Open to client projects and a full-time role.",
    alt: {
      main: "Henichesk District State Administration website, built by Maksym Shepeta",
      a: "Bilozerka community website on a phone",
      b: "Frekwencjomat attendance app on a phone",
      c: "HourFlow work-hours app on a phone",
    },
  },
  work: {
    title: "Selected work",
    intro: "Some projects you can open and test. Where a product has a dark mode, drag the slider to compare both themes.",
    items: {
      genichesk: {
        name: "Henichesk District State Administration",
        kicker: "Official government portal, 2025",
        body: "Residents and businesses find documents, news and services in one place. I was the sole developer: architecture, implementation, accessibility and deployment.",
        role: "Sole developer",
      },
      bilozerka: {
        name: "Bilozerka Territorial Community",
        kicker: "Official community website, 2025",
        body: "The community's main digital presence: local news, council decisions and services. Built from scratch and handed over, so the client team manages content without any technical knowledge.",
        role: "Sole developer",
      },
      frekwencjomat: {
        name: "Frekwencjomat",
        kicker: "Attendance tracker, 2026",
        body: "A free app for students of post-secondary and extramural schools: the schedule of sessions, attendance marking, and attendance per subject in hours and percent. The web app is live.",
        role: "Web app",
      },
      hourflow: {
        name: "HourFlow",
        kicker: "Work hours and earnings tracker, 2026",
        body: "Built for people on Polish employment contracts who struggle to track hours, net earnings and overtime across settlement periods. Product, UX, code and deployment are all mine, and I keep improving it from user feedback.",
        role: "Own product",
      },
      fitplan: {
        name: "FitPlan",
        kicker: "Gym plan app, 2026",
        body: "A training plan built from your profile, with the next workout always in front and an illustration for every exercise. It installs as an app, works offline and syncs through Supabase.",
        role: "Own product",
      },
      vitadent: {
        name: "Vitadent",
        kicker: "Dental clinic website, 2025–26",
        body: "A website for a dental clinic in Warsaw with an admin panel, so the clinic team can edit prices, the gallery and notices itself. The preview is public while the launch is prepared.",
        role: "Sole developer",
      },
    },
  },
  projects: {
    title: "All projects",
    intro: "Client work, products of my own and team projects.",
    items: {
      frekwencjomat: { name: "Frekwencjomat", role: "Web app", text: "Attendance tracking for students of extramural schools." },
      hourflow: { name: "HourFlow", role: "Own product", text: "Work hours, overtime and net earnings in one installable app." },
      warranty: { name: "Warranty Tracker", role: "Own product", text: "A mobile app that keeps receipts and warranties in one place: receipt scanning, repair history, reminders and exports. In development." },
      cipher: { name: "Cipher Studio", role: "Own tooling", text: "Tooling that produces YouTube videos from scripted episodes: images, voice-over and an upload pack. Private repository." },
      foodies: { name: "Foodies", role: "Front-end, team of 8", text: "A recipe-sharing app built by a bootcamp team: React 19, Redux Toolkit, a REST API and cookie-based sign-in." },
      trucks: { name: "TravelTrucks", role: "Course project", text: "A camper-van rental catalogue built to a Figma design during the GoIT bootcamp." },
      rental: { name: "RentalCar", role: "Course project", text: "A car rental catalogue built to a Figma design during the GoIT bootcamp." },
      fitplan: { name: "FitPlan", role: "Own product", text: "A gym plan built from your profile, working offline. Still in development." },
      vitadent: { name: "Vitadent", role: "Sole developer", text: "A dental clinic website with an admin panel for content. Launching soon." },
      genichesk: { name: "Henichesk District Administration", role: "Sole developer", text: "Official portal of a district state administration in Ukraine." },
      bilozerka: { name: "Bilozerka Community", role: "Sole developer", text: "Official website of a territorial community in Kherson Oblast." },
      repair: { name: "Repair & Reuse Portal", role: "Team lead", text: "A circular-economy platform for NGO Ecological News, built by a team of up to 10." },
      b2bTrade: { name: "B2B wholesale website", role: "Sole developer", text: "A company website for a US wholesale trading business, built from scratch with the client. The client is kept confidential." },
      b2bFinance: { name: "B2B trade-finance website", role: "Sole developer", text: "A company website for a US trade-finance business, from brief to launch. The client is kept confidential." },
      rent: { name: "RENT & WEAR", role: "Engineering thesis", text: "A clothing rental app on React Native and Firebase, shipped as an Android build." },
      cv: { name: "CV Generator", role: "Full-stack", text: "A MERN app with JWT authentication, built as a university project." },
      spendy: { name: "Spendy: Money Guard", role: "Front-end, team project", text: "A finance tracker with Redux state and validated forms, built by a bootcamp team." },
      yachtjet: { name: "YachtJet", role: "Team lead", text: "A yacht charter landing page, led as the technical lead." },
    },
  },
  approach: {
    title: "One developer or part of your team.",
    intro: "I have done the job in four different roles. Pick the one that fits your project.",
    roles: [
      {
        name: "Sole developer",
        text: "One person to talk to. I take a brief to launch: requirements, architecture, build, accessibility, deployment and handover.",
        proof: "Henichesk administration, Bilozerka community, two US B2B sites",
      },
      {
        name: "Team lead",
        text: "I led up to 10 developers and designers on a platform with a public site and an admin dashboard: technical decisions, coordination and delivery.",
        proof: "Repair & Reuse Portal, YachtJet",
      },
      {
        name: "Product builder",
        text: "I start from a real problem, design the feature set and the UX, write the code, then improve it from feedback.",
        proof: "HourFlow, Frekwencjomat, FitPlan",
      },
      {
        name: "Team member",
        text: "In an agile team I ship features on a production React Native app, work with senior developers and keep code review standards.",
        proof: "Iterators Mobile",
      },
    ],
  },
  services: {
    title: "What you can hire me for",
    items: [
      {
        name: "Mobile apps",
        text: "React Native and Expo apps for iOS and Android: interface, navigation, backend integration with Firebase or Supabase, and release builds with EAS.",
        tags: ["React Native", "Expo", "Firebase", "Supabase"],
      },
      {
        name: "Websites and portals",
        text: "Company sites, institutional portals and landing pages in React and Next.js. For content-heavy sites I use headless WordPress, so editors work in a panel they already know.",
        tags: ["React", "Next.js", "WordPress", "Accessibility"],
      },
      {
        name: "Web apps and PWAs",
        text: "Dashboards, admin panels and installable apps with sign-in, a database and offline support where it matters.",
        tags: ["TypeScript", "PWA", "MongoDB", "Supabase"],
      },
      {
        name: "A clean handover",
        text: "Code with a clear structure that is easy to pass on, so your team can run the product without me.",
        tags: ["Documentation", "Git", "Code review"],
      },
    ],
  },
  experience: {
    title: "Experience",
    items: [
      {
        role: "Junior React Native Developer",
        org: "Iterators Mobile",
        when: "Dec 2025 to now",
        where: "Warsaw, hybrid",
        text: "Building features of a production cross-platform mobile app in an agile team, with senior developers and consistent code quality.",
      },
      {
        role: "React Developer, freelance",
        org: "Independent",
        when: "May 2025 to now",
        where: "Poland, remote",
        text: "Websites and web apps for clients in different industries, from first call to launch: two government portals, a dental clinic site with an admin panel, two US B2B sites and a mobile app.",
      },
      {
        role: "Full Stack Web Developer and Team Lead",
        org: "NGO Ecological News",
        when: "Feb to Oct 2025",
        where: "Ukraine, remote",
        text: "Led a team of up to 10 on the Repair & Reuse Center, a community platform for circular economy, with a public app and an admin dashboard.",
      },
    ],
  },
  stack: {
    title: "Tools I work with",
    groups: {
      mobile: "Mobile",
      web: "Web",
      state: "State",
      data: "Backend and data",
      tools: "Tooling",
    },
  },
  proof: {
    title: "What people say",
    note: "Summaries of recommendations on LinkedIn.",
    items: [
      {
        name: "Nataliya Pasenko",
        role: "Director, Center for Electronic Government",
        relation: "Client",
        text: "Thanked me for the project's website: it works, it is friendly to use and it is reliable. The same words are on a Certificate of Appreciation from Spilna Komora | Ecological News (Sep 2025).",
      },
      {
        name: "Veronika Karpina",
        role: "Junior Front-end Developer",
        relation: "Same team",
        text: "Describes me as a strong technical team lead: architecture across backend, frontend, database and admin panel, clear communication and leadership.",
      },
      {
        name: "Eduard Parkhomenko",
        role: "Senior Frontend Developer, React and React Native",
        relation: "Studied together at GoIT",
        text: "Highlights responsibility, helping the team with Git and care for performance. Recommends me for development roles and project management.",
      },
    ],
  },
  education: {
    title: "Education",
    universities: {
      title: "Universities",
      items: [
        { name: "Neoversity", detail: "MSc, Computer Software Engineering", when: "2025 to 2027" },
        { name: "Lublin University of Technology", detail: "BEng, Computer Software Engineering, grade 4.5 of 5", when: "2021 to 2025" },
        { name: "Kyiv Aviation Institute", detail: "One year of Information Technology with a focus on cybersecurity, before moving to Lublin", when: "2021 to 2022" },
      ],
    },
    certificates: {
      title: "Certificates and courses",
      items: [
        { name: "Google AI Professional Certificate", detail: "Google", when: "Sep 2026" },
        { name: "English CEFR B2, result Very Good", detail: "Princeton Language Academy, 30 hours", when: "Dec 2025" },
        { name: "Full Stack JS Developer", detail: "GoIT: HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, Git", when: "May 2025" },
        { name: "Fundamentals of Website Development", detail: "IT-Elit: HTML and CSS", when: "Jan 2018" },
      ],
    },
  },
  more: {
    title: "Languages and publications",
    languages: {
      title: "Languages",
      items: [
        { name: "Ukrainian", level: "Native" },
        { name: "Polish", level: "Professional" },
        { name: "English", level: "B2, assessed in Dec 2025" },
      ],
    },
    publication: {
      title: "Publication",
      name: "“Authentication Technologies in Our Lives”",
      detail: "Conference “Challenges of Science Today”, National Aviation University, Kyiv",
      when: "May 2022",
    },
    award: {
      title: "Recognition",
      name: "Certificate of Appreciation",
      detail: "Spilna Komora | Ecological News, for building the project website",
      when: "Sep 2025",
    },
  },
  contact: {
    title: "Let’s build something people use.",
    text: "Tell me what you need: a mobile app, a website or a product that is still an idea.",
    email: "Email",
    linkedin: "LinkedIn",
    location: "Warsaw, Poland. Remote-friendly. I have worked with clients in Ukraine and the US.",
  },
  footer: {
    rights: "© 2026 Maksym Shepeta",
    built: "Built with Next.js. Set in Onest.",
    top: "Back to top",
  },
};

export type Dict = typeof en;
export default en;
