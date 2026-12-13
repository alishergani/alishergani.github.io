export type Lang = "en" | "ru";

export type Job = { n: string; w: string; r: string; l: string[]; s: string };
export type Tag = { t: string; new?: boolean };

export type Content = {
  navLabel: string;
  nav: { way: string; now: string; skills: string; term: string; contact: string };
  role: string;
  heroRest: string;
  ctaRide: string;
  ctaCv: string;
  facts: { b: string; s: string }[];
  wayLabel: string;
  wayTitle: string;
  wayHint: string;
  jobs: Job[];
  nowTitle: string;
  nowIntro: string;
  nowCards: { h: string; p: string; s: string }[];
  skillsTitle: string;
  skillsHint: string;
  skillGroups: { h: string; tags: Tag[] }[];
  termTitle: string;
  termHint1: string;
  termHint2: string;
  termAria: string;
  termBoot: string;
  termNotFound: (c: string) => string;
  contactTitle: string;
  mail: string;
  answers: Record<string, string>;
  ride: string;
  sudo: string[];
  sudoStart: string;
};

const en: Content = {
  navLabel: "Sections",
  nav: { way: "Path", now: "Now", skills: "Skills", term: "Terminal", contact: "Contact" },
  role: "Software Engineer",
  heroRest:
    " from Almaty. 6+ years shipping web products end to end: fintech, marketplaces, travel, LMS and now geoservices. Frontend, Node.js backends, architecture and performance.",
  ctaRide: "Ride through my career ↓",
  ctaCv: "Resume PDF",
  facts: [
    { b: "6+ years", s: "in production" },
    { b: "50→93%", s: "SEO after moving to SSR" },
    { b: "2000+", s: "tickets in a list, no lag" },
    { b: "200–400 ms", s: "first page render" },
  ],
  wayLabel: "Career",
  wayTitle: "My path",
  wayHint: "Keep scrolling",
  jobs: [
    { n: "iBEC Systems", w: "2019 · first steps", r: "Junior Software Engineer", l: ["First commercial frontend in Vue.js"], s: "Vue.js" },
    { n: "Kassa 24", w: "2019–2021", r: "Frontend Developer", l: ["Payment platform: payment setup, invoices, embeddable widgets", "Moved the frontend from jQuery to Vue.js"], s: "Vue.js" },
    { n: "Alatau City Market", w: "2021–2022", r: "Frontend Developer", l: ["Moved the marketplace from SPA to SSR", "Connected the web to the native app through WebView"], s: "React · Express.js · Redux Saga" },
    { n: "Kaspi.kz", w: "2022–2023", r: "Frontend Developer", l: ["Marketplace features inside a large fintech ecosystem", "Supported and evolved legacy code"], s: "JavaScript · MithrilJS" },
    { n: "Alatau City Market", w: "2023–2025 · came back and grew", r: "Frontend → Senior Frontend Developer", l: ["Led the SSR migration: SEO from 50% to 93%", "Travel platform: 2000+ tickets in a list with no lag", "Mentored two developers"], s: "React · TypeScript · Node.js" },
    { n: "DAR", w: "2026", r: "Senior Frontend Developer", l: ["BPM/LMS platform in an Nx monorepo", "Microfrontends on single-spa, move to Rspack", "BFF on NestJS, mentoring two frontend engineers"], s: "React · Nx · single-spa · NestJS" },
    { n: "Map product", w: "November 2026 — now", r: "Frontend Engineer", l: ["Business cabinet, map editor, moderation console", "Shared design system across products", "Building in pair with AI agents"], s: "Next.js · React 19 · Vite · Tailwind v4" },
  ],
  nowTitle: "Now: a map product",
  nowIntro: "What I work on:",
  nowCards: [
    { h: "Business cabinet", p: "Screens for companies: branches, reviews, vacancies, booking requests, business registration.", s: "Next.js · React · TypeScript" },
    { h: "Map editor", p: "Editing buildings right on the map: outline by vertices, rotation, properties and a 3D preview of the result.", s: "Vite · TanStack · WebGL map" },
    { h: "Moderation console", p: "Review queues for edits: before/after comparison, hotkeys, resilience to a bad network.", s: "React · Playwright · Vitest" },
    { h: "Design system", p: "A shared UI kit for the company's products: tokens, brand themes, components, npm releases.", s: "React 19 · Tailwind v4" },
  ],
  skillsTitle: "What I can do",
  skillsHint: "Green marks what I grew at my current job.",
  skillGroups: [
    { h: "Web and backend", tags: [{ t: "TypeScript" }, { t: "React 19" }, { t: "Next.js" }, { t: "Node.js · NestJS · BFF" }, { t: "REST" }, { t: "Vite" }, { t: "Redux" }, { t: "Tailwind v4" }] },
    { h: "Architecture and speed", tags: [{ t: "Microfrontends" }, { t: "Nx monorepos" }, { t: "SSR / SSG / ISG" }, { t: "Virtualization" }, { t: "Caching" }] },
    { h: "Maps and design systems", tags: [{ t: "Geodata and geometry editing", new: true }, { t: "3D on the map", new: true }, { t: "UI kit and tokens", new: true }, { t: "Accessibility and contrast", new: true }] },
    { h: "Quality and AI-native", tags: [{ t: "Code review" }, { t: "Mentoring" }, { t: "Screenshot tests", new: true }, { t: "Playwright · CI", new: true }, { t: "AI agents in development", new: true }, { t: "MCP · skills · hooks", new: true }, { t: "Spec-driven development", new: true }] },
  ],
  termTitle: "Ask the terminal",
  termHint1: "Type a command or press a button. Open it from anywhere with",
  termHint2: "or",
  termAria: "Terminal command",
  termBoot: "AlisherOS 1.0: hello, guest.\nType help to see the commands.",
  termNotFound: (c) => `command not found: ${c}. Type help`,
  contactTitle: "Let's build together",
  mail: "Email",
  answers: {
    help: "about     who I am\nnow       what I do now\nwork      where I worked\nskills    stack\nwins      what I am proud of\ncontact   how to reach me\ncv        open resume\nride      ride through my career\nclear     clear screen\n\nthere are a few secret ones too 👀",
    about:
      "Alisher Meldebek. Software Engineer from Almaty, now building a map product.\nI like system-level improvements, not just features:\narchitecture, speed, processes and growing people.",
    now: "A map product:\n• business cabinet\n• map editor: buildings, outlines, 3D\n• moderation console\n• design system",
    skills:
      "web           TypeScript · React · Next.js · Redux\nbackend       Node.js · NestJS · Express · BFF · REST\narchitecture  microfrontends · Nx · single-spa · SSR/SSG/ISG\nperformance   virtual scrolling · lazy loading · caching\nmaps          building geometry · 3D · geodata\nai            agents · MCP · skills · hooks · spec-driven\ntools         Rspack · Vite · Playwright · Figma MCP",
    wins: "✔ SEO from 50% to 93% by moving to SSR\n✔ 2000+ tickets in a list with no lag\n✔ 70–75% test coverage on the travel platform\n✔ first payment through WebView + native app",
    contact: "telegram  @alialishersher\nemail     alishermeldebek@gmail.com\ngithub    github.com/alishergani",
    whoami: "visitor. But you could become my future tech lead.",
    ls: "about.txt  work/  skills.json  wins.md  secret/",
    "ls secret": "Nothing here. Or you did not look hard enough: try sudo hire alisher",
    coffee: "☕ Brewed. Now we can do the review.",
    "rm -rf /": "Nice try. I have backups and code review.",
  },
  ride: "Let's go!",
  sudoStart: "[sudo] checking permissions…",
  sudo: ["████░░░░░░░░ 33%", "████████░░░░ 66%", "████████████ 100%", "✔ Great choice. Write me: t.me/alialishersher"],
};

const ru: Content = {
  navLabel: "Разделы",
  nav: { way: "Путь", now: "Сейчас", skills: "Скиллы", term: "Терминал", contact: "Контакты" },
  role: "Software Engineer",
  heroRest:
    " из Алматы. 6+ лет довожу веб-продукты до конца: финтех, маркетплейсы, travel, LMS и теперь геосервисы. Фронтенд, бэкенд на Node.js, архитектура и скорость.",
  ctaRide: "Поехали по карьере ↓",
  ctaCv: "Резюме PDF",
  facts: [
    { b: "6+ лет", s: "в продакшене" },
    { b: "50→93%", s: "SEO после перевода на SSR" },
    { b: "2000+", s: "билетов в выдаче без тормозов" },
    { b: "200–400 мс", s: "первый рендер страницы" },
  ],
  wayLabel: "Карьера",
  wayTitle: "Мой путь",
  wayHint: "Крути дальше",
  jobs: [
    { n: "iBEC Systems", w: "2019 · первые шаги", r: "Junior Software Engineer", l: ["Первый коммерческий фронтенд на Vue.js"], s: "Vue.js" },
    { n: "Kassa 24", w: "2019–2021", r: "Frontend Developer", l: ["Платёжная платформа: настройка платежей, счета, встраиваемые виджеты", "Перевёл фронтенд с jQuery на Vue.js"], s: "Vue.js" },
    { n: "Alatau City Market", w: "2021–2022", r: "Frontend Developer", l: ["Переход маркетплейса с SPA на SSR", "Связка веба с нативным приложением через WebView"], s: "React · Express.js · Redux Saga" },
    { n: "Kaspi.kz", w: "2022–2023", r: "Frontend Developer", l: ["Фичи маркетплейса внутри большой финтех-экосистемы", "Поддержка и развитие унаследованного кода"], s: "JavaScript · MithrilJS" },
    { n: "Alatau City Market", w: "2023–2025 · вернулся и вырос", r: "Frontend → Senior Frontend Developer", l: ["Провёл миграцию на SSR: SEO с 50% до 93%", "Travel-платформа: 2000+ билетов в выдаче без тормозов", "Менторил двух разработчиков"], s: "React · TypeScript · Node.js" },
    { n: "DAR", w: "2026", r: "Senior Frontend Developer", l: ["BPM/LMS-платформа в Nx-монорепозитории", "Микрофронтенды на single-spa, переезд на Rspack", "BFF на NestJS, менторю двух фронтендеров"], s: "React · Nx · single-spa · NestJS" },
    { n: "Картографический продукт", w: "ноябрь 2026 — сейчас", r: "Frontend Engineer", l: ["Кабинет бизнеса, редактор карты, консоль модерации", "Общая дизайн-система продуктов", "Разработка в паре с AI-агентами"], s: "Next.js · React 19 · Vite · Tailwind v4" },
  ],
  nowTitle: "Сейчас: картографический продукт",
  nowIntro: "Над чем работаю:",
  nowCards: [
    { h: "Кабинет бизнеса", p: "Экраны для компаний: филиалы, отзывы, вакансии, заявки на бронь, регистрация бизнеса.", s: "Next.js · React · TypeScript" },
    { h: "Редактор карты", p: "Правка зданий прямо на карте: контур по вершинам, поворот, свойства и 3D-просмотр результата.", s: "Vite · TanStack · WebGL-карта" },
    { h: "Консоль модерации", p: "Очереди проверки правок: сравнение «было и стало», горячие клавиши, устойчивость к плохой сети.", s: "React · Playwright · Vitest" },
    { h: "Дизайн-система", p: "Общий UI-кит для продуктов компании: токены, темы брендов, компоненты, релизы в npm.", s: "React 19 · Tailwind v4" },
  ],
  skillsTitle: "Что умею",
  skillsHint: "Зелёным отмечено то, что прокачал на текущей работе.",
  skillGroups: [
    { h: "Веб и бэкенд", tags: [{ t: "TypeScript" }, { t: "React 19" }, { t: "Next.js" }, { t: "Node.js · NestJS · BFF" }, { t: "REST" }, { t: "Vite" }, { t: "Redux" }, { t: "Tailwind v4" }] },
    { h: "Архитектура и скорость", tags: [{ t: "Микрофронтенды" }, { t: "Nx-монорепозитории" }, { t: "SSR / SSG / ISG" }, { t: "Виртуализация" }, { t: "Кэширование" }] },
    { h: "Карты и дизайн-системы", tags: [{ t: "Геоданные и редактирование геометрии", new: true }, { t: "3D на карте", new: true }, { t: "UI-кит и токены", new: true }, { t: "Доступность и контраст", new: true }] },
    { h: "Качество и AI-native", tags: [{ t: "Code review" }, { t: "Менторинг" }, { t: "Скриншотные тесты", new: true }, { t: "Playwright · CI", new: true }, { t: "AI-агенты в разработке", new: true }, { t: "MCP · skills · hooks", new: true }, { t: "Разработка от спецификации", new: true }] },
  ],
  termTitle: "Спроси терминал",
  termHint1: "Набери команду или нажми кнопку. Открывается из любого места по",
  termHint2: "или",
  termAria: "Команда терминала",
  termBoot: "AlisherOS 1.0: привет, гость.\nНабери help, чтобы увидеть команды.",
  termNotFound: (c) => `команда не найдена: ${c}. Набери help`,
  contactTitle: "Давай строить вместе",
  mail: "Почта",
  answers: {
    help: "about     кто я\nnow       чем занят сейчас\nwork      где работал\nskills    стек\nwins      чем горжусь\ncontact   как связаться\ncv        открыть резюме\nride      прокатиться по карьере\nclear     очистить\n\nи ещё есть пара секретных 👀",
    about:
      "Alisher Meldebek. Software Engineer из Алматы, сейчас делаю картографический продукт.\nЛюблю не просто фичи, а системные улучшения:\nархитектуру, скорость, процессы и рост людей.",
    now: "Картографический продукт:\n• кабинет бизнеса\n• редактор карты: здания, контуры, 3D\n• консоль модерации\n• дизайн-система",
    skills:
      "web           TypeScript · React · Next.js · Redux\nbackend       Node.js · NestJS · Express · BFF · REST\narchitecture  microfrontends · Nx · single-spa · SSR/SSG/ISG\nperformance   virtual scrolling · lazy loading · caching\nmaps          геометрия зданий · 3D · геоданные\nai            агенты · MCP · skills · hooks · spec-driven\ntools         Rspack · Vite · Playwright · Figma MCP",
    wins: "✔ SEO с 50% до 93% переходом на SSR\n✔ 2000+ билетов в выдаче без тормозов\n✔ тесты на 70–75% в travel-платформе\n✔ первая оплата через WebView + нативное приложение",
    contact: "telegram  @alialishersher\nemail     alishermeldebek@gmail.com\ngithub    github.com/alishergani",
    whoami: "visitor. Но можешь стать моим будущим тимлидом.",
    ls: "about.txt  work/  skills.json  wins.md  secret/",
    "ls secret": "Тут пусто. Или ты плохо искал: попробуй sudo hire alisher",
    coffee: "☕ Заварил. Теперь можно и ревью.",
    "rm -rf /": "Хорошая попытка. У меня есть бэкапы и code review.",
  },
  ride: "Поехали!",
  sudoStart: "[sudo] проверяю полномочия…",
  sudo: ["████░░░░░░░░ 33%", "████████░░░░ 66%", "████████████ 100%", "✔ Отличный выбор. Пиши: t.me/alialishersher"],
};

export const content: Record<Lang, Content> = { en, ru };
