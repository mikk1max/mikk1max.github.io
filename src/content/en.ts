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
      pdf: "View PDF",
      online: "View online",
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
      },
      bilozerka: {
        name: "Bilozerka Territorial Community",
        kicker: "Official community website, 2025",
        body: "The community's main digital presence: local news, council decisions and services. Built from scratch and handed over, so the client team manages content without any technical knowledge.",
      },
      frekwencjomat: {
        name: "Frekwencjomat",
        kicker: "Attendance tracker, 2026",
        body: "A free app for students of post-secondary and extramural schools: the schedule of sessions, attendance marking, and attendance per subject in hours and percent. The web app is live.",
      },
      hourflow: {
        name: "HourFlow",
        kicker: "Work hours and earnings tracker, 2026",
        body: "Built for people on Polish employment contracts who struggle to track hours, net earnings and overtime across settlement periods. Product, UX, code and deployment are all mine, and I keep improving it from user feedback.",
      },
      fitplan: {
        name: "FitPlan",
        kicker: "Gym plan app, 2026",
        body: "A training plan built from your profile, with the next workout always in front and an illustration for every exercise. It installs as an app, works offline and syncs through Supabase.",
      },
      vitadent: {
        name: "Vitadent",
        kicker: "Dental clinic website, 2025–26",
        body: "A website for a dental clinic in Warsaw with an admin panel, so the clinic team can edit prices, the gallery and notices itself. The preview is public while the launch is prepared.",
      },
    },
  },
  projects: {
    title: "All projects",
    intro: "Everything I have built, newest first. Delivered means finished and handed over, but not public.",
    labels: {
      fields: { type: "Type", role: "Role", stack: "Stack", status: "Status" },
      types: { website: "Website", webapp: "Web app", mobile: "Mobile app", tool: "Tool" },
      roles: { sole: "Sole developer", lead: "Team lead", member: "Team member" },
      kinds: { client: "Client work", own: "Own products", study: "Study projects" },
      status: { live: "Live", building: "In development", delivered: "Delivered" },
      all: "All",
      showAll: "Show all {n} projects",
      showLess: "Show fewer",
    },
    items: {
      frekwencjomat: { name: "Frekwencjomat", text: "Attendance tracking for students of extramural schools." },
      hourflow: { name: "HourFlow", text: "Work hours, overtime and net earnings in one installable app." },
      warranty: { name: "Warranty Tracker", text: "A mobile app that keeps receipts and warranties in one place: receipt scanning, repair history, reminders and exports." },
      cipher: { name: "Cipher Studio", text: "Tooling that produces YouTube videos from scripted episodes: images, voice-over and an upload pack." },
      foodies: { name: "Foodies", text: "A recipe-sharing app built by a bootcamp team: React 19, Redux Toolkit, a REST API and cookie-based sign-in." },
      trucks: { name: "TravelTrucks", text: "A camper-van rental catalogue built to a Figma design during the GoIT bootcamp." },
      rental: { name: "RentalCar", text: "A car rental catalogue built to a Figma design during the GoIT bootcamp." },
      fitplan: { name: "FitPlan", text: "A gym plan built from your profile, working offline." },
      vitadent: { name: "Vitadent", text: "A dental clinic website with an admin panel for content." },
      genichesk: { name: "Henichesk District Administration", text: "Official portal of a district state administration in Ukraine." },
      bilozerka: { name: "Bilozerka Community", text: "Official website of a territorial community in Kherson Oblast." },
      repair: { name: "Repair & Reuse Portal", text: "A circular-economy platform for NGO Ecological News, built by a team of up to 10." },
      b2bTrade: { name: "B2B wholesale website", text: "A company website for a US wholesale trading business, built from scratch with the client. The client is kept confidential." },
      b2bFinance: { name: "B2B trade-finance website", text: "A company website for a US trade-finance business, from brief to launch. The client is kept confidential." },
      rent: { name: "RENT & WEAR", text: "A clothing rental app on React Native and Firebase, shipped as an Android build." },
      cv: { name: "CV Generator", text: "A MERN app with JWT authentication, built as a university project." },
      spendy: { name: "Spendy: Money Guard", text: "A finance tracker with Redux state and validated forms, built by a bootcamp team." },
      yachtjet: { name: "YachtJet", text: "A yacht charter landing page, led as the technical lead." },
    },
  },
  approach: {
    title: "One developer or part of your team.",
    intro: "I have done the job in four different roles. Pick the one that fits your project.",
    proofLabel: "Seen in",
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
        role: "React Native Developer",
        org: "Iterators Mobile",
        when: "Dec 2025 to now",
        where: "Warsaw, hybrid",
        text: "I ship features in a production cross-platform mobile app as part of an agile team. I work next to senior developers and keep to the team’s code-review and quality standards.",
      },
      {
        role: "React Developer, freelance",
        org: "Independent",
        when: "May 2025 to now",
        where: "Poland, remote",
        text: "I take clients from the first call to launch, on my own. So far: two government portals, a dental clinic site with an admin panel, two sites for US B2B companies and a mobile app.",
      },
      {
        role: "Full Stack Web Developer and Team Lead",
        org: "NGO Ecological News",
        when: "Feb to Oct 2025",
        where: "Ukraine, remote",
        text: "Led up to 10 developers and designers on the Repair & Reuse Center, a community platform for the circular economy. I owned the architecture across backend, frontend, database and admin dashboard, plus coordination and delivery.",
      },
    ],
  },
  stack: {
    title: "Tools I work with",
    hint: "Pick a tool to see the projects where I used it.",
    pick: "Pick a tool: the number is how many of my projects use it.",
    usedIn: " is used in ",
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
    note: "Excerpts from recommendations on LinkedIn.",
    items: [
      {
        name: "Nataliya Pasenko",
        role: "Director, Center for Electronic Government",
        relation: "Client",
        quote: "Thanks to your technical expertise, thoughtful solutions, and commitment to quality, we now have a functional, user-friendly, and reliable digital platform.",
        text: "Your work became the foundation that made our ideas accessible and our message visible. Thank you for your professionalism, support, and being part of this important step toward building a more sustainable future.",
      },
      {
        name: "Veronika Karpina",
        role: "Frontend Developer",
        relation: "Same team",
        quote: "He combines strong technical expertise with the ability to inspire and guide a team. I would be glad to work with him again.",
        text: "Maksym was the technical team lead on our joint project. He is highly responsible, detail-oriented, proactive, and a great problem solver. He built the architecture for the backend, frontend, database, and admin interface, and made collaboration smooth and effective.",
      },
      {
        name: "Eduard Parkhomenko",
        role: "Senior Frontend Developer, React and React Native",
        relation: "Same team, and we studied together at GoIT",
        quote: "He proved to be a responsible and technically competent specialist who performed his tasks efficiently and supported the team.",
        text: "Max helped us organize our work with Git: he explained proper committing, branch structure, and merging. He also kept checking performance with webpage.speed.dev and suggested ways to improve speed and quality. I recommend him as a qualified specialist for positions in development and project management.",
      },
    ],
  },
  education: {
    title: "Education",
    universities: {
      title: "Universities",
      items: [
        { id: "neoversity", name: "Neoversity / WOOLF", detail: "Computer Software Engineering, MSc", when: "2025 to 2027" },
        { id: "lut", name: "Lublin University of Technology", detail: "Computer Science, BEng", when: "2021 to 2025" },
        {
          id: "kai",
          name: "Kyiv Aviation Institute",
          detail: "Cybersecurity, Computer and Software Engineering, Bachelor’s",
          when: "2021 to 2022",
          moved: "Transferred to Lublin in 2022",
        },
      ],
    },
    certificates: {
      title: "Certificates and courses",
      items: [
        { id: "google-ai", name: "Google AI Professional Certificate", detail: "Google", when: "Sep 2026" },
        { id: "nawa-b2", name: "Polish, CEFR B2", detail: "State Commission for Polish as a Foreign Language", when: "Jul 2026" },
        { id: "princeton-b2", name: "English, CEFR B2", detail: "Princeton Language Academy", when: "Dec 2025" },
        { id: "goit", name: "Full Stack JS Developer", detail: "GoIT", when: "May 2025" },
        { id: "it-elit", name: "Fundamentals of Website Development", detail: "IT-Elit", when: "Jan 2018" },
      ],
    },
  },
  languages: {
    title: "Languages",
    items: [
      { name: "Polish", level: "Professional" },
      { name: "English", level: "Upper-intermediate, B2" },
      { name: "Ukrainian", level: "Native" },
      { name: "Russian", level: "Fluent" },
    ],
  },
  awards: {
    title: "Awards",
    items: [
      { id: "award-komora", kind: "Award", name: "Certificate of Appreciation", detail: "Spilna Komora | Ecological News", when: "Sep 2025" },
      {
          id: "pub-auth",
          kind: "Publication",
          name: "“Authentication Technologies in Our Lives”",
          detail: "Challenges of Science Today, National Aviation University",
          when: "May 2022",
        },
    ],
  },
  packages: {
    title: "Start a project",
    intro: "Pick the closest match, then write to me. The exact quote comes after a short call, because the scope decides the price.",
    quote: "Quote after a short call",
    ask: "Ask for a quote",
    subject: "Project",
    items: {
      website: {
        name: "Website",
        for: "Company sites, portals and landing pages",
        points: ["Responsive build from your design or my layout", "Accessible, fast, search-friendly markup", "A content panel your team can edit: headless WordPress or a custom admin", "Deployment and a clean handover"],
      },
      webapp: {
        name: "Web app",
        for: "Dashboards, internal tools and installable PWAs",
        points: ["Sign-in, roles and an admin panel", "Database and API: Supabase, Node.js or MongoDB", "Offline support where it matters", "Deployment and documentation"],
      },
      mobile: {
        name: "Mobile app",
        for: "iOS and Android from one codebase",
        points: ["React Native and Expo", "Backend with Firebase or Supabase", "Release builds with EAS", "Support through store submission"],
      },
      team: {
        name: "Join your team",
        for: "Part-time or full-time, inside your product",
        points: ["Features in your React or React Native codebase", "Code review and agile routines", "Clear written communication in English, Polish or Ukrainian", "Handover notes for everything I touch"],
      },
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
