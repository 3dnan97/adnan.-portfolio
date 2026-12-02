import type { ImageMetadata } from "astro";
import type { Locale } from "../lib/i18n";
import { projectCover } from "../lib/assets";

export type { Locale } from "../lib/i18n";
export { locales } from "../lib/i18n";

/* ─────────────────────────────────────────────────────────────
   Types
   ───────────────────────────────────────────────────────────── */

/** One row of the hero "perf trace": before/after bars are drawn to scale. */
export type TraceRow = {
  label: string;
  before: string;
  after: string;
  /** Numeric values (same unit) used only to size the bars. */
  beforeValue: number;
  afterValue: number;
};

export type Fact = { label: string; value: string };

type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
  stack?: string[];
};

type SkillCategory = { title: string; items: string[] };

/** Locale-independent project data — defined once below. */
type ProjectBase = {
  id: string;
  /** Optional — leave out if unknown; the year column then stays empty. */
  year?: number;
  stacks: string[];
  featured?: boolean;
  url?: string;
  repoUrl?: string;
  /** Screenshot imported from src/assets/projects/<id>/… (shown inside a browser frame). */
  cover?: ImageMetadata;
  /** Drawn schematic shown when there's no screenshot (e.g. internal tools). */
  illustration?: "table-map";
  /** Shown in the browser-frame address bar when there's no public URL. */
  displayUrl?: string;
  internal?: boolean;
};

/** Locale-specific project copy. */
type ProjectText = {
  title: string;
  summary: string;
  impact?: string;
  metric?: { value: string; label: string };
  badge?: string;
};

export type Project = ProjectBase & ProjectText;

export type PortfolioContent = {
  locale: Locale;
  direction: "ltr" | "rtl";
  pageTitle: string;
  metaDescription: string;
  nav: {
    work: string;
    experience: string;
    about: string;
    skills: string;
    contact: string;
  };
  identity: {
    name: string;
    shortName: string;
    role: string;
    location: string;
    email: string;
    phone: string;
    githubUrl: string;
    linkedinUrl: string;
    /** Path to the CV PDF in /public (e.g. "/cv/adnan-al-khlaki-cv-en.pdf"). Hidden when empty. */
    cvUrl?: string;
  };
  hero: {
    name: string;
    /** Short positioning line under the name. Wrap a phrase in *asterisks* to italicise it in accent colour. */
    tagline: string;
    summary: string;
    /** Availability pill. Leave empty to hide it. */
    availability?: string;
    ctaWork: string;
    ctaContact: string;
    trace: {
      title: string;
      caption: string;
      beforeLabel: string;
      afterLabel: string;
      rows: TraceRow[];
    };
  };
  sectionLabels: {
    work: string;
    experience: string;
    about: string;
    skills: string;
    contact: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    facts: Fact[];
  };
  experience: {
    heading: string;
    items: ExperienceItem[];
  };
  projects: {
    heading: string;
    lede: string;
    moreHeading: string;
    items: Project[];
  };
  skills: {
    heading: string;
    categories: SkillCategory[];
  };
  contact: {
    heading: string;
    intro: string;
    footerNote: string;
  };
  ui: {
    skipToContent: string;
    menu: string;
    close: string;
    themeToggle: string;
    languageSwitcher: string;
    downloadCv: string;
    viewCaseStudy: string;
    liveSite: string;
    internalProject: string;
    showMore: string;
    showLess: string;
    copyEmail: string;
    copied: string;
    /** Live self-measurement line in the hero. {v} is replaced in the browser. */
    telemetry: { label: string; loaded: string; weight: string; thirdParty: string };
    orWrite: string;
    backToWork: string;
    nextProject: string;
    caseStudy: {
      role: string;
      timeframe: string;
      stack: string;
      results: string;
      confidential: string;
    };
    contactFormNameLabel: string;
    contactFormEmailLabel: string;
    contactFormMessageLabel: string;
    contactFormSubmitLabel: string;
    contactFormSending: string;
    contactFormRequiredError: string;
    contactFormEmailInvalidError: string;
    contactFormSuccess: string;
    contactFormError: string;
  };
};

/* ─────────────────────────────────────────────────────────────
   Shared (locale-independent) data
   ───────────────────────────────────────────────────────────── */

const sharedIdentity = {
  name: "Adnan Al-Khlaki",
  shortName: "Adnan",
  email: "adnanalkhlaki@gmail.com",
  // Intentionally empty: a phone number on a public page invites spam. Set it to show a tel: link.
  phone: "",
  githubUrl: "https://github.com/3dnan97",
  linkedinUrl: "https://www.linkedin.com/in/3dnan997/",
  // TODO(content): drop a CV PDF into /public/cv/ and set e.g. "/cv/adnan-al-khlaki-cv-en.pdf" per locale.
  //                Use a version WITHOUT phone number / reference contacts — this file is public.
};

const sharedStacks = ["Astro", "TypeScript", "Tailwind CSS", "Netlify"];

/**
 * Order here = order on the page. `featured: true` projects get the large
 * showcase treatment; the rest are listed compactly underneath.
 * To add a screenshot: put it in src/assets/projects/<id>/cover.png and
 * `import` it at the top of this file, then set `cover`.
 */
const projectBase: ProjectBase[] = [
  {
    id: "genai-monitoring",
    year: 2026,
    featured: true,
    internal: true,
    displayUrl: "internal · genai-hub / monitoring",
    stacks: ["Python", "Flask", "FastAPI", "Web Components", "Langfuse", "Bootstrap 5"],
  },
  {
    id: "data-explorer",
    year: 2025,
    featured: true,
    internal: true,
    displayUrl: "internal · data-explorer",
    illustration: "table-map",
    stacks: ["JavaScript", "Flask", "Cosmos DB", "Bootstrap"],
  },
  {
    id: "corporate-portal",
    year: 2026,
    displayUrl: "in progress · under NDA",
    stacks: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker", "GitHub Actions"],
  },
  {
    id: "solar-site",
    year: 2026,
    featured: true,
    url: "https://asaspower.net",
    stacks: sharedStacks,
  },
  {
    id: "coffee-site",
    year: 2026,
    featured: true,
    url: "https://yafagolden.com",
    stacks: sharedStacks,
  },
  {
    id: "job-tracker",
    year: 2026,
    stacks: ["React", "TypeScript", "Vite", "Supabase", "Tailwind CSS"],
  },
  {
    id: "go-websocket",
    // TODO(content): year
    stacks: ["Go", "WebSockets", "JavaScript", "Node.js"],
  },
  {
    id: "sensor-viz",
    year: 2022,
    stacks: ["React", "JavaScript", "Express", "REST"],
  },
  {
    id: "minijava-compiler",
    // TODO(content): year
    stacks: ["Java", "JavaCC", "JVM Bytecode"],
  },
  {
    id: "react-prototype",
    year: 2025,
    internal: true,
    stacks: ["React", "TypeScript", "SCSS", "Bootstrap"],
  },
  {
    id: "portfolio-site",
    year: 2026,
    stacks: ["Astro", "TypeScript", "React", "CSS", "Netlify"],
  },
];

const buildProjects = (text: Record<string, ProjectText>): Project[] =>
  projectBase.map((base) => ({ ...base, cover: base.cover ?? projectCover(base.id), ...text[base.id] }));

/* ─────────────────────────────────────────────────────────────
   Content per locale
   ───────────────────────────────────────────────────────────── */

const portfolioContent: Record<Locale, PortfolioContent> = {
  en: {
    locale: "en",
    direction: "ltr",
    pageTitle: "Adnan Al-Khlaki — Full-Stack Developer",
    metaDescription:
      "Full-stack developer in Aachen, Germany. TypeScript, React, Python and PostgreSQL — I build fast, accessible web apps and make slow ones fast.",
    nav: {
      work: "Work",
      experience: "Experience",
      about: "About",
      skills: "Skills",
      contact: "Contact",
    },
    identity: {
      ...sharedIdentity,
      role: "Full-Stack Developer",
      location: "Aachen, Germany",
    },
    hero: {
      name: "Adnan Al-Khlaki",
      tagline: "I build full-stack web apps — and make *slow ones fast.*",
      summary:
        "Full-stack developer in Aachen with a B.Sc. in Computer Science. TypeScript, React and Python from the database to the UI — shipped in production at FEV Europe and for international clients, with performance gains I've measured.",
      availability: "Open to full-stack roles · Germany, remote or hybrid",
      ctaWork: "See selected work",
      ctaContact: "Get in touch",
      trace: {
        title: "Before / after, measured in production",
        caption: "FEV Europe internal tools, 2025–26. Real users, not a benchmark.",
        beforeLabel: "before",
        afterLabel: "after",
        rows: [
          { label: "Initial page load", before: "5–9 s", after: "~1.5 s", beforeValue: 5, afterValue: 1.5 },
          { label: "Pagination latency", before: "~1.5 s", after: "<0.2 s", beforeValue: 1.5, afterValue: 0.2 },
          { label: "AI review pipeline", before: "~4.5 min", after: "~1 min", beforeValue: 270, afterValue: 60 },
        ],
      },
    },
    sectionLabels: {
      work: "Selected work",
      experience: "Experience",
      about: "About",
      skills: "Toolkit",
      contact: "Contact",
    },
    about: {
      heading: "Frontend polish, backend depth.",
      paragraphs: [
        "I'm a full-stack developer based in Aachen. I'm happiest where a product's interface meets its backend — React and TypeScript on the front, Python, Node.js and PostgreSQL behind it — and where \"it works\" isn't the finish line, but \"it's fast and it's clear\".",
        "I recently finished my B.Sc. in Computer Science at FH Aachen. My bachelor thesis at FEV Europe was a monitoring and feedback architecture for the company-wide GenAI platform: usage, AI cost and user feedback, in one place.",
        "Since October 2026 I work as a freelance full-stack developer, currently architecting a multilingual corporate platform for an international client in a TypeScript monorepo.",
      ],
      facts: [
        { label: "Based in", value: "Aachen, Germany" },
        { label: "Education", value: "B.Sc. Computer Science, FH Aachen (2026)" },
        { label: "Focus", value: "Full-stack · Performance · GenAI tooling" },
        { label: "Languages", value: "Arabic (native) · English (fluent) · German (business fluent)" },
        { label: "Availability", value: "Available with ~4 weeks' notice" },
      ],
    },
    experience: {
      heading: "Where I’ve built things.",
      items: [
        {
          title: "Freelance Full-Stack Developer",
          company: "Self-employed · Remote",
          period: "Oct 2026 - Present",
          stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
          bullets: [
            "Architecting a multilingual web platform for an international client in a TypeScript monorepo.",
            "Building type-safe full-stack services with Next.js, React, Tailwind CSS, NestJS, REST APIs, JWT, PostgreSQL and Prisma.",
            "Setting up Docker-based development, automated unit / integration / E2E testing and GitHub Actions CI/CD.",
          ],
        },
        {
          title: "Freelance Frontend Developer",
          company: "ASAS Power · Yafa Golden Coffee",
          period: "Feb 2026 - May 2026",
          stack: ["Astro", "React", "TypeScript", "Tailwind CSS"],
          bullets: [
            "Built two bilingual (EN / AR) websites with Astro, React, TypeScript and Tailwind CSS, reaching Lighthouse scores of 95+ for performance and SEO.",
            "Delivered each project independently from UI/UX design to production deployment, with mobile-first layouts and full RTL/LTR switching.",
            "Designed a decoupled JSON content system that separates layout from content, so text changes need no code changes.",
          ],
        },
        {
          title: "Bachelor Thesis: GenAI Monitoring & Feedback Architecture",
          company: "FEV Europe GmbH",
          period: "Jan 2026 - Aug 2026",
          stack: ["Python", "Flask", "FastAPI", "JavaScript", "Langfuse"],
          bullets: [
            "Designed and built a hybrid monitoring architecture for the company-wide GenAI Hub that brings active usage, AI executions, token cost and user feedback together.",
            "Developed a browser-based tracker for active time (inactivity detection, tab visibility, heartbeats) and reusable JavaScript Web Components for thumbs, star and yes/no feedback.",
            "Built a Python analytics SDK with Flask and FastAPI integrations and relay endpoints around a unified event model.",
            "Integrated Langfuse for tracing, token and cost tracking and linked user feedback to individual AI executions — after deciding to adopt it rather than rebuild AI observability myself.",
            "Extended the admin dashboard with active time, tool usage, cost aggregates and feedback analysis.",
            "Introduced video documentation as a format for presenting results, supporting transparency and asynchronous teamwork.",
          ],
        },
        {
          title: "Full-Stack Developer — Working Student (External at FEV)",
          company: "RWTH MMP (Employer of Record) · FEV Europe GmbH (Workplace)",
          period: "Sep 2025 - Jan 2026",
          stack: ["JavaScript", "Flask", "Python", "REST"],
          bullets: [
            "Optimized a backend-heavy review pipeline, reducing analysis runtime from ~4.5 min to ~1 min (−78%) by parallelizing independent AI/API calls.",
            "Developed interactive GenAI web interfaces, including a real-time streaming chatbot with SharePoint integration.",
            "Maintained and refined responsive UI components (complex steppers and proprietary workflows) across 10+ internal tools in total across internship + working-student periods.",
            "Reviewed code, refactored Flask components and improved API interaction performance for analysis pipelines.",
          ],
        },
        {
          title: "Full-Stack Developer — Intern",
          company: "FEV Europe GmbH",
          period: "Apr 2025 - Aug 2025",
          stack: ["JavaScript", "Flask", "Cosmos DB", "Socket.IO", "React"],
          bullets: [
            "Built an end-to-end internal data explorer with multi-filters, table and map views, and skeleton loaders.",
            "Cut initial page load from 5-9s down to ~1.5s through server-side pagination and optimized data handling.",
            "Reduced pagination latency from ~1.5s to <0.2s using background prefetching and a client-side cache of up to 10 pages.",
            "Resolved timeout issues by moving long-running checks to background Python threads and sending live progress via Socket.IO.",
            "Built a document chatbot with streamed answers and citations, and a requirement-review tool with AI-assisted checks and PDF export.",
            "Engineered prompts so AI responses come back as valid JSON the UI can render reliably.",
            "Prototyped a React + TypeScript pilot to evaluate migrating from vanilla JavaScript, and supported onboarding of new team members.",
          ],
        },
      ],
    },
    projects: {
      heading: "Things I’ve built.",
      lede: "Production tools used inside a global engineering company, a platform for an international client, and client sites that are live today.",
      moreHeading: "More projects",
      items: buildProjects({
        "genai-monitoring": {
          title: "GenAI Hub — Monitoring & Feedback",
          summary:
            "A hybrid monitoring system for a company-wide GenAI platform: own tracking and feedback components combined with Langfuse for AI observability. It shows who uses which tool, what each AI execution costs and how users rate the result.",
          impact:
            "Replaced estimated usage time and cost-blind reporting with measured active time, per-execution token cost and feedback linked to the exact AI run.",
          badge: "Bachelor thesis · FEV Europe GmbH",
        },
        "data-explorer": {
          title: "Internal Data Explorer",
          summary:
            "Full-stack tool that makes large datasets browsable through maps, multi-filters and tables — built end to end, from the Flask backend to the interface.",
          impact:
            "Initial load cut from 5-9s to ~1.5s with server-side pagination, then page changes brought under 0.2s with background prefetching and caching.",
          metric: { value: "5–9s → 1.5s", label: "initial load" },
          badge: "Internal · FEV Europe GmbH",
        },
        "corporate-portal": {
          title: "Multilingual Corporate Portal & Catalog",
          summary:
            "A multilingual corporate website with a curated product catalog and quote requests for an international client — a TypeScript monorepo with a Next.js frontend, a NestJS REST API and PostgreSQL via Prisma.",
          impact: "Docker-based development, automated unit / integration / E2E tests and GitHub Actions CI/CD from day one.",
          badge: "In progress · International client",
        },
        "solar-site": {
          title: "ASAS Power — Corporate Website",
          summary:
            "A bilingual website that introduces ASAS Power's solar solutions to both Arabic and international markets—with products, partners, and a seamless contact experience in both languages.",
          impact: "SEO-ready and lightning-fast—99/100 performance and 91/100 SEO score deliver instant discoverability in both languages",
          metric: { value: "99/100", label: "Lighthouse performance" },
        },
        "coffee-site": {
          title: "Yafa Golden Coffee — Landing Page",
          summary: "Landing page that brings Yafa's story to life for both Arabic and English speakers, with zero content duplication.",
          impact: "Bilingual presence without the typical overhead - one edit updates all language versions instantly",
        },
        "job-tracker": {
          title: "Job Application Tracker",
          summary:
            "React + TypeScript single-page app for managing job applications: Supabase authentication with protected routes, full CRUD, a status dashboard, filtering and search.",
          impact: "Shared state with context + reducer, typed Supabase API hooks, and proper loading, empty and error states.",
        },
        "go-websocket": {
          title: "Real-Time Ticket System",
          summary:
            "A Go server that coordinates multiple JavaScript clients over WebSockets: everyone sees a shared ticket list update live and claims tickets in real time, with mutex-protected shared state and an error when two clients grab the same ticket.",
          badge: "University project",
        },
        "sensor-viz": {
          title: "Real-Time Sensor Data Visualization",
          summary:
            "In an interdisciplinary agile team with an industry partner, I extended a React web app with live visualizations of sensor data streams over REST interfaces, and fixed bugs and refined the UI for stability and usability.",
          badge: "FH Aachen · Industry partner",
        },
        "minijava-compiler": {
          title: "MiniJava Compiler",
          summary:
            "A compiler for a subset of Java: a JavaCC grammar and parser, AST visitors for symbol tables, scoping and type checking, and JVM bytecode generation for loops, conditionals, functions and procedures.",
          badge: "University project",
        },
        "react-prototype": {
          title: "GenAIHub Prototype",
          summary:
            "React + Vite prototype of an internal homepage to evaluate migrating from static HTML/vanilla JS to reusable components and routing.",
          impact:
            "De-risked the migration decision by proving a maintainable component + routing structure (layouts, breadcrumbs) for faster iteration",
          badge: "Internal · FEV Europe GmbH",
        },
        "portfolio-site": {
          title: "This Portfolio",
          summary:
            "A trilingual portfolio built with Astro: all copy comes from one typed source, with full RTL support, a light/dark theme and Markdown case studies.",
          impact: "Reusable content structure with central content management enabling instant, error-free updates across all languages",
        },
      }),
    },
    skills: {
      heading: "My toolkit.",
      categories: [
        { title: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Java"] },
        { title: "Frontend", items: ["React", "Next.js", "Astro", "HTML5 / CSS3", "Tailwind CSS", "Bootstrap"] },
        { title: "Backend", items: ["Node.js / Express", "NestJS", "Flask", "FastAPI", "REST APIs", "WebSockets"] },
        { title: "Data", items: ["PostgreSQL", "Prisma", "Azure Cosmos DB", "Supabase"] },
        { title: "AI & Observability", items: ["GenAI / LLMs", "Langfuse", "Prompt Engineering"] },
        { title: "DevOps & Tools", items: ["Git / GitHub", "Docker", "CI/CD", "Linux / Bash", "Netlify"] },
        { title: "Practices", items: ["Unit / Integration / E2E Testing", "Clean Code", "Design Patterns", "Agile / Scrum", "OWASP Top 10", "Caching / Performance"] },
      ],
    },
    contact: {
      heading: "Let’s build something fast.",
      intro: "Open to full-stack roles in Germany — on-site, hybrid or remote — and to freelance collaborations. Tell me what you’re building.",
      footerNote: "Designed & built by Adnan Al-Khlaki · Aachen",
    },
    ui: {
      skipToContent: "Skip to content",
      menu: "Menu",
      close: "Close",
      themeToggle: "Toggle dark mode",
      languageSwitcher: "Language",
      downloadCv: "Download CV",
      viewCaseStudy: "Read case study",
      liveSite: "Visit live site",
      internalProject: "Internal tool — details under NDA",
      showMore: "Show more",
      showLess: "Show less",
      copyEmail: "Copy email",
      copied: "Copied!",
      telemetry: { label: "This page, measured on your device:", loaded: "loaded in {v}", weight: "{v} transferred", thirdParty: "{v} third-party requests" },
      orWrite: "Or send a message",
      backToWork: "All work",
      nextProject: "Next project",
      caseStudy: {
        role: "Role",
        timeframe: "Timeframe",
        stack: "Stack",
        results: "Results",
        confidential: "Internal tool. Screens and data are anonymized.",
      },
      contactFormNameLabel: "Name",
      contactFormEmailLabel: "Email",
      contactFormMessageLabel: "Message",
      contactFormSubmitLabel: "Send message",
      contactFormSending: "Sending...",
      contactFormRequiredError: "This field is required.",
      contactFormEmailInvalidError: "Please enter a valid email address.",
      contactFormSuccess: "Message sent successfully.",
      contactFormError: "Something went wrong. Please try again.",
    },
  },

  de: {
    locale: "de",
    direction: "ltr",
    pageTitle: "Adnan Al-Khlaki — Full-Stack-Entwickler",
    metaDescription:
      "Full-Stack-Entwickler in Aachen. TypeScript, React, Python und PostgreSQL — ich baue schnelle, barrierefreie Webanwendungen und mache langsame schnell.",
    nav: {
      work: "Projekte",
      experience: "Erfahrung",
      about: "Über mich",
      skills: "Skills",
      contact: "Kontakt",
    },
    identity: {
      ...sharedIdentity,
      role: "Full-Stack-Entwickler",
      location: "Aachen, Deutschland",
    },
    hero: {
      name: "Adnan Al-Khlaki",
      tagline: "Ich baue Full-Stack-Webanwendungen — und mache *langsame schnell.*",
      summary:
        "Full-Stack-Entwickler in Aachen mit B.Sc. Informatik. TypeScript, React und Python von der Datenbank bis zur Oberfläche — produktiv im Einsatz bei der FEV Europe und für internationale Kunden, mit gemessenen Performance-Gewinnen.",
      availability: "Offen für Full-Stack-Stellen · Deutschland, remote oder hybrid",
      ctaWork: "Ausgewählte Projekte",
      ctaContact: "Kontakt aufnehmen",
      trace: {
        title: "Vorher / nachher, in Produktion gemessen",
        caption: "Interne Tools bei FEV Europe, 2025–26. Echte Nutzung, kein Benchmark.",
        beforeLabel: "vorher",
        afterLabel: "nachher",
        rows: [
          { label: "Initiale Ladezeit", before: "5–9 s", after: "~1,5 s", beforeValue: 5, afterValue: 1.5 },
          { label: "Paginierungs-Latenz", before: "~1,5 s", after: "<0,2 s", beforeValue: 1.5, afterValue: 0.2 },
          { label: "KI-Review-Pipeline", before: "~4,5 min", after: "~1 min", beforeValue: 270, afterValue: 60 },
        ],
      },
    },
    sectionLabels: {
      work: "Ausgewählte Projekte",
      experience: "Erfahrung",
      about: "Über mich",
      skills: "Toolkit",
      contact: "Kontakt",
    },
    about: {
      heading: "Frontend-Feinschliff, Backend-Tiefe.",
      paragraphs: [
        "Ich bin Full-Stack-Entwickler in Aachen. Am wohlsten fühle ich mich dort, wo die Oberfläche eines Produkts auf sein Backend trifft — React und TypeScript vorne, Python, Node.js und PostgreSQL dahinter — und wo „es funktioniert“ nicht das Ziel ist, sondern „es ist schnell und verständlich“.",
        "Mein B.Sc. Informatik an der FH Aachen habe ich kürzlich abgeschlossen. Meine Bachelorarbeit bei der FEV Europe war eine Monitoring- und Feedback-Architektur für die unternehmensweite GenAI-Plattform: Nutzung, KI-Kosten und Nutzerfeedback an einem Ort.",
        "Seit Oktober 2026 arbeite ich freiberuflich als Full-Stack-Entwickler und konzipiere aktuell eine mehrsprachige Unternehmensplattform für einen internationalen Kunden in einem TypeScript-Monorepo.",
      ],
      facts: [
        { label: "Standort", value: "Aachen, Deutschland" },
        { label: "Studium", value: "B.Sc. Informatik, FH Aachen (2026)" },
        { label: "Fokus", value: "Full-Stack · Performance · GenAI-Tooling" },
        { label: "Sprachen", value: "Arabisch (Muttersprache) · Englisch (fließend) · Deutsch (verhandlungssicher)" },
        { label: "Verfügbarkeit", value: "Mit ca. 4 Wochen Vorlaufzeit" },
      ],
    },
    experience: {
      heading: "Wo ich Dinge gebaut habe.",
      items: [
        {
          title: "Freiberuflicher Full-Stack-Entwickler",
          company: "Selbstständig · Remote",
          period: "10.2026 - Heute",
          stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
          bullets: [
            "Architektur einer mehrsprachigen Webplattform für einen internationalen Kunden in einem TypeScript-Monorepo.",
            "Entwicklung typsicherer Full-Stack-Services mit Next.js, React, Tailwind CSS, NestJS, REST-APIs, JWT, PostgreSQL und Prisma.",
            "Aufbau von Docker-basierter Entwicklung, automatisierten Unit-/Integrations-/E2E-Tests und GitHub-Actions-CI/CD.",
          ],
        },
        {
          title: "Freiberuflicher Frontend-Entwickler",
          company: "ASAS Power · Yafa Golden Coffee",
          period: "02.2026 - 05.2026",
          stack: ["Astro", "React", "TypeScript", "Tailwind CSS"],
          bullets: [
            "Zwei zweisprachige (EN / AR) Websites mit Astro, React, TypeScript und Tailwind CSS entwickelt — Lighthouse 95+ bei Performance und SEO.",
            "Beide Projekte eigenständig von UI/UX-Design bis Live-Deployment umgesetzt, Mobile-First und mit vollständigem RTL/LTR-Wechsel.",
            "Ein entkoppeltes JSON-Content-System entworfen, das Layout und Inhalt trennt — Textänderungen erfordern keinen Code.",
          ],
        },
        {
          title: "Bachelorarbeit: GenAI Monitoring- & Feedback-Architektur",
          company: "FEV Europe GmbH",
          period: "01.2026 - 08.2026",
          stack: ["Python", "Flask", "FastAPI", "JavaScript", "Langfuse"],
          bullets: [
            "Hybride Monitoring-Architektur für den unternehmensweiten GenAI Hub entworfen und umgesetzt: aktive Nutzung, KI-Ausführungen, Token-Kosten und Nutzerfeedback an einem Ort.",
            "Browserbasierten Tracker für aktive Nutzungszeit (Inaktivitätserkennung, Tab-Sichtbarkeit, Heartbeats) und wiederverwendbare JavaScript Web Components für Daumen-, Sterne- und Ja/Nein-Feedback entwickelt.",
            "Python-Analytics-SDK mit Flask- und FastAPI-Integration sowie Relay-Endpunkten auf Basis eines einheitlichen Event-Modells gebaut.",
            "Langfuse für Tracing, Token- und Kostenerfassung integriert und Nutzerfeedback einzelnen KI-Ausführungen zugeordnet — nach der Entscheidung, es zu nutzen, statt KI-Observability selbst nachzubauen.",
            "Das Admin-Dashboard um aktive Nutzungszeit, Tool-Nutzung, Kostenaggregate und Feedback-Auswertung erweitert.",
            "Videodokumentation als Format zur Ergebnispräsentation eingeführt, das Transparenz und asynchrone Zusammenarbeit unterstützt.",
          ],
        },
        {
          title: "Full-Stack Developer — Werkstudent (extern bei FEV)",
          company: "RWTH MMP (Arbeitgeber) · FEV Europe GmbH (Einsatzort)",
          period: "09.2025 - 01.2026",
          stack: ["JavaScript", "Flask", "Python", "REST"],
          bullets: [
            "Backend-lastige Review-Pipeline optimiert und die Analyselaufzeit durch Parallelisierung unabhängiger AI/API-Aufrufe von ~4,5 Minuten auf ~1 Minute (−78 %) reduziert.",
            "Interaktive GenAI-Weboberflächen entwickelt, darunter ein Echtzeit-Streaming-Chatbot mit SharePoint-Integration.",
            "Responsive UI-Komponenten (komplexe Stepper und proprietäre Workflows) über insgesamt 10+ interne Tools aus Praktikums- und Werkstudentenphase umgesetzt, weiterentwickelt und gewartet.",
            "Code-Reviews, Refactoring von Flask-Komponenten und Verbesserung der API-Interaktionsleistung für Analyse-Pipelines.",
          ],
        },
        {
          title: "Full-Stack Developer — Praktikum",
          company: "FEV Europe GmbH",
          period: "04.2025 - 08.2025",
          stack: ["JavaScript", "Flask", "Cosmos DB", "Socket.IO", "React"],
          bullets: [
            "Internen Data Explorer end-to-end umgesetzt, mit Mehrfachfiltern, Tabellen- und Kartenansicht sowie Skeleton Loadern.",
            "Ladezeit der Startseite von 5-9 Sekunden auf ~1,5 Sekunden verkürzt — durch serverseitige Paginierung und optimierte Datenverarbeitung.",
            "Paginierungslatenz von ~1,5 Sekunden auf unter 0,2 Sekunden reduziert — durch Prefetching im Hintergrund und einen clientseitigen Cache von bis zu 10 Seiten.",
            "Timeout-Probleme gelöst, indem lang laufende Prüfungen in Python-Hintergrund-Threads liefen und der Fortschritt live per Socket.IO gemeldet wurde.",
            "Dokument-Chatbot mit gestreamten Antworten und Zitaten sowie ein Requirement-Review-Tool mit KI-gestützten Prüfungen und PDF-Export gebaut.",
            "Prompts so gestaltet, dass KI-Antworten zuverlässig als valides JSON für die Oberfläche zurückkommen.",
            "React-/TypeScript-Prototyp zur Bewertung einer Migration von Vanilla JavaScript entwickelt; Unterstützung bei der Einarbeitung neuer Teammitglieder.",
          ],
        },
      ],
    },
    projects: {
      heading: "Was ich gebaut habe.",
      lede: "Produktive Tools in einem globalen Engineering-Unternehmen, eine Plattform für einen internationalen Kunden und Kundenwebsites, die heute live sind.",
      moreHeading: "Weitere Projekte",
      items: buildProjects({
        "genai-monitoring": {
          title: "GenAI Hub — Monitoring & Feedback",
          summary:
            "Ein hybrides Monitoring-System für eine unternehmensweite GenAI-Plattform: eigene Tracking- und Feedback-Komponenten kombiniert mit Langfuse für KI-Observability. Es zeigt, wer welches Tool nutzt, was jede KI-Ausführung kostet und wie Nutzer das Ergebnis bewerten.",
          impact:
            "Geschätzte Nutzungszeiten und kostenblindes Reporting durch gemessene aktive Zeit, Token-Kosten pro Ausführung und Feedback ersetzt, das der konkreten KI-Ausführung zugeordnet ist.",
          badge: "Bachelorarbeit · FEV Europe GmbH",
        },
        "data-explorer": {
          title: "Interner Data Explorer",
          summary:
            "Full-Stack-Tool, das große Datensätze über Karten, Mehrfachfilter und Tabellen durchsuchbar macht — end-to-end gebaut, vom Flask-Backend bis zur Oberfläche.",
          impact:
            "Ladezeit durch serverseitige Paginierung von 5–9 s auf ~1,5 s verkürzt, Seitenwechsel dank Prefetching und Caching auf unter 0,2 s gebracht.",
          metric: { value: "5–9s → 1,5s", label: "initiale Ladezeit" },
          badge: "Intern · FEV Europe GmbH",
        },
        "corporate-portal": {
          title: "Mehrsprachiges Unternehmensportal & Katalog",
          summary:
            "Eine mehrsprachige Unternehmenswebsite mit kuratiertem Produktkatalog und Angebotsanfragen für einen internationalen Kunden — ein TypeScript-Monorepo mit Next.js-Frontend, NestJS-REST-API und PostgreSQL über Prisma.",
          impact: "Docker-basierte Entwicklung, automatisierte Unit-/Integrations-/E2E-Tests und GitHub-Actions-CI/CD von Anfang an.",
          badge: "In Arbeit · Internationaler Kunde",
        },
        "solar-site": {
          title: "ASAS Power — Unternehmenswebsite",
          summary:
            "Eine zweisprachige Website, die Asas Powers Solarlösungen für arabische und internationale Märkte vorstellt - mit Produkten, Partnern und nahtloser Kontakterfahrung in beiden Sprachen.",
          impact: "SEO-optimiert und blitzschnell - 99/100 Performance und 91/100 SEO Score für sofortige Auffindbarkeit in beiden Sprachen",
          metric: { value: "99/100", label: "Lighthouse-Performance" },
        },
        "coffee-site": {
          title: "Yafa Golden Coffee — Landing Page",
          summary: "Landing Page, die Yafas Geschichte für arabische und englische Sprachräume zum Leben erweckt - ohne Content-Duplikation.",
          impact: "Zweisprachige Präsenz ohne zusätzlichen Overhead - eine Änderung aktualisiert alle Sprachversionen sofort",
        },
        "job-tracker": {
          title: "Job Application Tracker",
          summary:
            "React-/TypeScript-Single-Page-App zur Verwaltung von Bewerbungen: Supabase-Authentifizierung mit geschützten Routen, vollständiges CRUD, Status-Dashboard, Filter und Suche.",
          impact: "Geteilter Zustand mit Context + Reducer, typisierte Supabase-API-Hooks sowie saubere Lade-, Leer- und Fehlerzustände.",
        },
        "go-websocket": {
          title: "Echtzeit-Ticketsystem",
          summary:
            "Ein Go-Server, der mehrere JavaScript-Clients über WebSockets koordiniert: Alle sehen eine gemeinsame Ticketliste live und übernehmen Tickets in Echtzeit — mit Mutex-geschütztem gemeinsamem Zustand und einer Fehlermeldung, wenn zwei Clients dasselbe Ticket wollen.",
          badge: "Hochschulprojekt",
        },
        "sensor-viz": {
          title: "Echtzeit-Sensordaten-Visualisierung",
          summary:
            "In einem interdisziplinären agilen Team mit einem Industriepartner habe ich eine React-Webanwendung um Live-Visualisierungen von Sensordatenströmen über REST-Schnittstellen erweitert, Fehler behoben und die Oberfläche für Stabilität und Bedienbarkeit verbessert.",
          badge: "FH Aachen · Industriepartner",
        },
        "minijava-compiler": {
          title: "MiniJava-Compiler",
          summary:
            "Ein Compiler für eine Teilmenge von Java: JavaCC-Grammatik und Parser, AST-Visitors für Symboltabellen, Scoping und Typprüfung sowie JVM-Bytecode-Generierung für Schleifen, Verzweigungen, Funktionen und Prozeduren.",
          badge: "Hochschulprojekt",
        },
        "react-prototype": {
          title: "GenAIHub-Prototyp",
          summary:
            "React + Vite Prototyp einer internen Homepage zur Evaluierung der Migration von statischem HTML/Vanilla JS zu wiederverwendbaren Komponenten und Routing.",
          impact:
            "Migrationsentscheidung abgesichert durch Beweis einer wartbaren Komponenten- und Routing-Struktur (Layouts, Breadcrumbs) für schnellere Iteration",
          badge: "Intern · FEV Europe GmbH",
        },
        "portfolio-site": {
          title: "Dieses Portfolio",
          summary:
            "Ein dreisprachiges Portfolio mit Astro: Alle Inhalte stammen aus einer typisierten Quelle, mit vollständiger RTL-Unterstützung, Light/Dark-Theme und Markdown-Case-Studies.",
          impact: "Wiederverwendbare Inhaltsstruktur mit zentraler Inhaltsverwaltung, die sofortige und fehlerfreie Aktualisierungen in allen Sprachen ermöglicht",
        },
      }),
    },
    skills: {
      heading: "Mein Toolkit.",
      categories: [
        { title: "Sprachen", items: ["TypeScript", "JavaScript", "Python", "SQL", "Java"] },
        { title: "Frontend", items: ["React", "Next.js", "Astro", "HTML5 / CSS3", "Tailwind CSS", "Bootstrap"] },
        { title: "Backend", items: ["Node.js / Express", "NestJS", "Flask", "FastAPI", "REST APIs", "WebSockets"] },
        { title: "Daten", items: ["PostgreSQL", "Prisma", "Azure Cosmos DB", "Supabase"] },
        { title: "KI & Observability", items: ["GenAI / LLMs", "Langfuse", "Prompt Engineering"] },
        { title: "DevOps & Tools", items: ["Git / GitHub", "Docker", "CI/CD", "Linux / Bash", "Netlify"] },
        { title: "Praktiken", items: ["Unit-/Integrations-/E2E-Tests", "Clean Code", "Design Patterns", "Agile / Scrum", "OWASP Top 10", "Caching / Performance"] },
      ],
    },
    contact: {
      heading: "Lass uns etwas Schnelles bauen.",
      intro: "Ich bin offen für Full-Stack-Stellen in Deutschland — vor Ort, hybrid oder remote — und für freiberufliche Zusammenarbeit. Erzähl mir, was du baust.",
      footerNote: "Gestaltet & entwickelt von Adnan Al-Khlaki · Aachen",
    },
    ui: {
      skipToContent: "Zum Inhalt springen",
      menu: "Menü",
      close: "Schließen",
      themeToggle: "Dunkelmodus umschalten",
      languageSwitcher: "Sprache",
      downloadCv: "Lebenslauf",
      viewCaseStudy: "Case Study lesen",
      liveSite: "Live-Website",
      internalProject: "Internes Tool — Details unter NDA",
      showMore: "Mehr anzeigen",
      showLess: "Weniger anzeigen",
      copyEmail: "E-Mail kopieren",
      copied: "Kopiert!",
      telemetry: { label: "Diese Seite, gemessen auf Ihrem Gerät:", loaded: "geladen in {v}", weight: "{v} übertragen", thirdParty: "{v} Anfragen an Drittanbieter" },
      orWrite: "Oder schreib mir direkt",
      backToWork: "Alle Projekte",
      nextProject: "Nächstes Projekt",
      caseStudy: {
        role: "Rolle",
        timeframe: "Zeitraum",
        stack: "Stack",
        results: "Ergebnisse",
        confidential: "Internes Tool. Screens und Daten sind anonymisiert.",
      },
      contactFormNameLabel: "Name",
      contactFormEmailLabel: "E-Mail",
      contactFormMessageLabel: "Nachricht",
      contactFormSubmitLabel: "Nachricht senden",
      contactFormSending: "Wird gesendet...",
      contactFormRequiredError: "Dieses Feld ist erforderlich.",
      contactFormEmailInvalidError: "Bitte gib eine gültige E-Mail-Adresse ein.",
      contactFormSuccess: "Nachricht erfolgreich gesendet.",
      contactFormError: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    },
  },

  ar: {
    locale: "ar",
    direction: "rtl",
    pageTitle: "عدنان الخلاقي — مطوّر Full-Stack",
    metaDescription: "مطوّر Full-Stack في آخن، ألمانيا. TypeScript وReact وPython وPostgreSQL — أبني تطبيقات ويب سريعة وسهلة الوصول، وأجعل البطيء منها سريعًا.",
    nav: {
      work: "الأعمال",
      experience: "الخبرة",
      about: "نبذة",
      skills: "المهارات",
      contact: "تواصل",
    },
    identity: {
      ...sharedIdentity,
      shortName: "عدنان",
      role: "مطوّر Full-Stack",
      location: "آخن، ألمانيا",
    },
    hero: {
      name: "عدنان الخلاقي",
      tagline: "أبني تطبيقات ويب متكاملة (Full-Stack) — *وأجعل البطيء منها سريعًا.*",
      summary:
        "مطوّر Full-Stack في آخن، حاصل على بكالوريوس علوم الحاسوب. TypeScript وReact وPython من قاعدة البيانات حتى الواجهة — أعمال في بيئة الإنتاج لدى FEV Europe ولعملاء دوليين، مع تحسينات أداء مُقاسة.",
      availability: "متاح لوظائف Full-Stack · ألمانيا، عن بُعد أو هجين",
      ctaWork: "شاهد أعمالي",
      ctaContact: "تواصل معي",
      trace: {
        title: "قبل / بعد، مُقاسة في بيئة الإنتاج",
        caption: "أدوات داخلية في FEV Europe، 2025–2026. استخدام حقيقي، لا اختبار معياري.",
        beforeLabel: "قبل",
        afterLabel: "بعد",
        rows: [
          { label: "التحميل الأولي", before: "5–9 s", after: "~1.5 s", beforeValue: 5, afterValue: 1.5 },
          { label: "زمن التنقل بين الصفحات", before: "~1.5 s", after: "<0.2 s", beforeValue: 1.5, afterValue: 0.2 },
          { label: "مسار مراجعة الذكاء الاصطناعي", before: "~4.5 min", after: "~1 min", beforeValue: 270, afterValue: 60 },
        ],
      },
    },
    sectionLabels: {
      work: "أعمال مختارة",
      experience: "الخبرة",
      about: "نبذة",
      skills: "الأدوات",
      contact: "تواصل",
    },
    about: {
      heading: "إتقان الواجهة، وعمق الخلفية.",
      paragraphs: [
        "أنا مطوّر Full-Stack في آخن. أكون في أفضل حالاتي حيث تلتقي واجهة المنتج بخلفيته — React وTypeScript في الواجهة، وPython وNode.js وPostgreSQL خلفها — وحيث لا يكون الهدف أن \"يعمل\" فقط، بل أن يكون سريعًا وواضحًا.",
        "أنهيت مؤخرًا بكالوريوس علوم الحاسوب في FH Aachen. كانت رسالتي في FEV Europe بناء معمارية مراقبة وتغذية راجعة لمنصة GenAI على مستوى الشركة: الاستخدام وتكلفة الذكاء الاصطناعي وآراء المستخدمين في مكان واحد.",
        "منذ أكتوبر 2026 أعمل كمطوّر Full-Stack مستقل، وأصمّم حاليًا منصة شركة متعددة اللغات لعميل دولي ضمن TypeScript monorepo.",
      ],
      facts: [
        { label: "المقر", value: "آخن، ألمانيا" },
        { label: "الدراسة", value: "بكالوريوس علوم الحاسوب، FH Aachen (2026)" },
        { label: "التركيز", value: "Full-Stack · الأداء · أدوات GenAI" },
        { label: "اللغات", value: "العربية (لغة أم) · الإنجليزية (بطلاقة) · الألمانية (مستوى مهني)" },
        { label: "التوفر", value: "خلال 4 أسابيع تقريبًا من التعاقد" },
      ],
    },
    experience: {
      heading: "أين قمت ببناء المنتجات.",
      items: [
        {
          title: "مطوّر Full-Stack مستقل",
          company: "عمل حر · عن بُعد",
          period: "أكتوبر 2026 - الآن",
          stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
          bullets: [
            "تصميم معمارية منصة ويب متعددة اللغات لعميل دولي ضمن TypeScript monorepo.",
            "بناء خدمات Full-Stack آمنة الأنواع باستخدام Next.js وReact وTailwind CSS وNestJS وREST APIs وJWT وPostgreSQL وPrisma.",
            "إعداد بيئة تطوير مبنية على Docker واختبارات آلية (Unit / Integration / E2E) وCI/CD عبر GitHub Actions.",
          ],
        },
        {
          title: "مطوّر واجهات أمامية مستقل",
          company: "ASAS Power · Yafa Golden Coffee",
          period: "فبراير 2026 - مايو 2026",
          stack: ["Astro", "React", "TypeScript", "Tailwind CSS"],
          bullets: [
            "بناء موقعين ثنائيي اللغة (EN / AR) باستخدام Astro وReact وTypeScript وTailwind CSS بدرجات Lighthouse تتجاوز 95 في الأداء وSEO.",
            "تنفيذ كل مشروع باستقلالية من تصميم UI/UX حتى النشر، بواجهات Mobile-First وتبديل كامل بين RTL وLTR.",
            "تصميم نظام محتوى JSON منفصل يفصل التخطيط عن المحتوى، فلا يحتاج تعديل النصوص إلى تغيير الكود.",
          ],
        },
        {
          title: "رسالة البكالوريوس: معمارية مراقبة وتغذية راجعة لـ GenAI",
          company: "FEV Europe GmbH",
          period: "يناير 2026 - أغسطس 2026",
          stack: ["Python", "Flask", "FastAPI", "JavaScript", "Langfuse"],
          bullets: [
            "تصميم وبناء معمارية مراقبة هجينة لمنصة GenAI Hub على مستوى الشركة، تجمع الاستخدام الفعلي وتنفيذات الذكاء الاصطناعي وتكلفة الـ tokens وآراء المستخدمين.",
            "تطوير متتبّع في المتصفح لوقت النشاط الفعلي (كشف الخمول، ظهور التبويب، heartbeats) ومكوّنات JavaScript Web Components قابلة لإعادة الاستخدام لتقييمات الإبهام والنجوم ونعم/لا.",
            "بناء Analytics SDK بلغة Python مع تكامل Flask وFastAPI ونقاط relay فوق نموذج أحداث موحّد.",
            "دمج Langfuse لتتبّع التنفيذات وقياس الـ tokens والتكلفة، وربط آراء المستخدمين بتنفيذات الذكاء الاصطناعي المحددة — بعد قرار استخدامه بدل إعادة بناء مراقبة الذكاء الاصطناعي بنفسي.",
            "توسيع لوحة الإدارة بوقت النشاط واستخدام الأدوات وتجميع التكاليف وتحليل التقييمات.",
            "اعتماد التوثيق بالفيديو كصيغة لعرض النتائج، بما يدعم الشفافية والعمل غير المتزامن.",
          ],
        },
        {
          title: "مطوّر Full-Stack — عمل طالب (خارجي لدى FEV)",
          company: "RWTH MMP (صاحب العقد) · FEV Europe GmbH (مكان العمل)",
          period: "سبتمبر 2025 - يناير 2026",
          stack: ["JavaScript", "Flask", "Python", "REST"],
          bullets: [
            "تحسين مسار مراجعة داخلي كثيف على مستوى الـBackend وتقليص زمن التحليل من ~4.5 دقائق إلى ~1 دقيقة (−78%) عبر موازاة الاستدعاءات المستقلة لـ AI/API.",
            "تطوير واجهات GenAI تفاعلية، منها روبوت محادثة بالبث اللحظي مع تكامل SharePoint.",
            "صيانة وتطوير مكونات واجهة responsive (Stepper معقد وعمليات داخلية خاصة) عبر 10+ أدوات داخلية إجمالًا خلال فترتي التدريب وعمل الطالب.",
            "مراجعة الكود وإعادة هيكلة مكونات Flask وتحسين أداء التفاعل مع API ضمن مسارات التحليل.",
          ],
        },
        {
          title: "مطوّر Full-Stack — تدريب",
          company: "FEV Europe GmbH",
          period: "أبريل 2025 - أغسطس 2025",
          stack: ["JavaScript", "Flask", "Cosmos DB", "Socket.IO", "React"],
          bullets: [
            "بناء مستكشف بيانات داخلي بشكل متكامل مع فلاتر متعددة وعرض جداول وخرائط وSkeleton Loaders.",
            "خفض زمن التحميل الأولي من 5-9 ثوانٍ إلى ~1.5 ثانية عبر pagination من جهة الخادم ومعالجة محسّنة للبيانات.",
            "خفض زمن التنقل بين الصفحات من ~1.5 ثانية إلى أقل من 0.2 ثانية عبر prefetching في الخلفية وذاكرة تخزين مؤقت لحتى 10 صفحات.",
            "حل مشاكل timeout بنقل الفحوصات طويلة المدة إلى خيوط Python في الخلفية مع بث التقدم لحظيًا عبر Socket.IO.",
            "بناء روبوت محادثة للمستندات بإجابات متدفقة ومراجع، وأداة لمراجعة المتطلبات بفحوصات بمساعدة الذكاء الاصطناعي وتصدير PDF.",
            "صياغة الـ prompts بحيث تعود إجابات الذكاء الاصطناعي بصيغة JSON صالحة تعرضها الواجهة بموثوقية.",
            "إنشاء نموذج React وTypeScript تجريبي لتقييم الانتقال من Vanilla JavaScript، ودعم إدماج أعضاء جدد في الفريق.",
          ],
        },
      ],
    },
    projects: {
      heading: "ما الذي قمت ببنائه.",
      lede: "أدوات إنتاجية داخل شركة هندسية عالمية، ومنصة لعميل دولي، ومواقع لعملاء تعمل اليوم.",
      moreHeading: "مشاريع أخرى",
      items: buildProjects({
        "genai-monitoring": {
          title: "GenAI Hub — المراقبة والتغذية الراجعة",
          summary:
            "نظام مراقبة هجين لمنصة GenAI على مستوى الشركة: مكوّنات تتبّع وتغذية راجعة خاصة، مدمجة مع Langfuse لمراقبة الذكاء الاصطناعي. يُظهر من يستخدم أي أداة، وكم تكلّف كل عملية تنفيذ، وكيف يقيّم المستخدمون النتيجة.",
          impact:
            "استبدال وقت الاستخدام التقديري وتقارير التكلفة المحدودة بوقت نشاط مُقاس وتكلفة tokens لكل تنفيذ وتقييمات مرتبطة بالتنفيذ المحدد.",
          badge: "رسالة البكالوريوس · FEV Europe GmbH",
        },
        "data-explorer": {
          title: "مستكشف بيانات داخلي",
          summary:
            "أداة Full-Stack تجعل مجموعات البيانات الكبيرة قابلة للتصفح عبر الخرائط والفلاتر المتعددة والجداول — بُنيت بشكل متكامل، من خلفية Flask إلى الواجهة.",
          impact:
            "خفض زمن التحميل من 5–9 ثوانٍ إلى ~1.5 ثانية عبر pagination من جهة الخادم، وتقليص التنقل بين الصفحات إلى أقل من 0.2 ثانية عبر prefetching والتخزين المؤقت.",
          metric: { value: "5–9s → 1.5s", label: "التحميل الأولي" },
          badge: "داخلي · FEV Europe GmbH",
        },
        "corporate-portal": {
          title: "بوابة شركة متعددة اللغات وكتالوج",
          summary:
            "موقع شركة متعدد اللغات مع كتالوج منتجات منتقى وطلبات عروض أسعار لعميل دولي — TypeScript monorepo بواجهة Next.js وواجهة برمجية NestJS وقاعدة PostgreSQL عبر Prisma.",
          impact: "تطوير مبني على Docker واختبارات آلية (Unit / Integration / E2E) وCI/CD عبر GitHub Actions منذ اليوم الأول.",
          badge: "قيد التنفيذ · عميل دولي",
        },
        "solar-site": {
          title: "أساس باور — موقع الشركة",
          summary:
            "موقع ثنائي اللغة يقدم حلول أساس باور الشمسية للأسواق العربية والعالمية - مع المنتجات والشركاء وتجربة اتصال سلسة بكلا اللغتين.",
          impact: "جاهز لمحركات البحث وسريع البرق - درجة أداء 99/100 ودرجة SEO 91/100 توفران قابلية اكتشاف فورية بكلا اللغتين",
          metric: { value: "99/100", label: "أداء Lighthouse" },
        },
        "coffee-site": {
          title: "يافع جولدن كوفي — صفحة هبوط",
          summary: "صفحة هبوط تحيي قصة مقهى يافع لمتحدثي اللغة العربية والإنجليزية، بشخصية مميزة.",
          impact: "حضور ثنائي اللغة بدون الإجراءات الإدارية المعتادة - تحديث واحد يحدّث جميع الإصدارات اللغوية على الفور",
        },
        "job-tracker": {
          title: "متتبّع طلبات التوظيف",
          summary:
            "تطبيق صفحة واحدة بـ React وTypeScript لإدارة طلبات التوظيف: مصادقة Supabase مع مسارات محمية وعمليات CRUD كاملة ولوحة حالات وتصفية وبحث.",
          impact: "حالة مشتركة عبر context وreducer، وhooks مكتوبة الأنواع للتعامل مع Supabase، وحالات تحميل وفراغ وخطأ مُعالَجة.",
        },
        "go-websocket": {
          title: "نظام تذاكر لحظي",
          summary:
            "خادم Go ينسّق عدة عملاء JavaScript عبر WebSockets: يرى الجميع قائمة تذاكر مشتركة تتحدث لحظيًا ويحجزون التذاكر فورًا، مع حالة مشتركة محمية بـ mutex ورسالة خطأ عندما يحاول عميلان حجز التذكرة نفسها.",
          badge: "مشروع جامعي",
        },
        "sensor-viz": {
          title: "عرض بيانات الحساسات لحظيًا",
          summary:
            "ضمن فريق Agile متعدد التخصصات مع شريك صناعي، وسّعت تطبيق React بعروض مرئية لحظية لتدفقات بيانات الحساسات عبر واجهات REST، وعالجت الأخطاء وحسّنت الواجهة لثبات وسهولة استخدام أفضل.",
          badge: "FH Aachen · شريك صناعي",
        },
        "minijava-compiler": {
          title: "مترجم MiniJava",
          summary:
            "مترجم لجزء من لغة Java: قواعد ومحلّل JavaCC، وزوّار AST لجداول الرموز والنطاقات وفحص الأنواع، وتوليد JVM bytecode للحلقات والشروط والدوال والإجراءات.",
          badge: "مشروع جامعي",
        },
        "react-prototype": {
          title: "نموذج GenAIHub الأولي",
          summary:
            "نموذج أولي React + Vite لواجهة داخلية لتقييم الانتقال من HTML/JavaScript الثابت إلى مكونات قابلة لإعادة الاستخدام والتوجيه.",
          impact: "قلّل درجة مخاطر قرار الانتقال بإثبات بنية مكونات وتوجيه قابلة للصيانة (تخطيطات ومسارات تنقل) لتسريع التكرار",
          badge: "داخلي · FEV Europe GmbH",
        },
        "portfolio-site": {
          title: "هذا المعرض",
          summary: "معرض أعمال بثلاث لغات مبني بـ Astro، يدير كل المحتوى من مصدر واحد مكتوب الأنواع، مع دعم كامل للعربية (RTL) ووضع داكن ودراسات حالة بصيغة Markdown.",
          impact: "بنية محتوى قابلة لإعادة الاستخدام تدعم لغات متعددة من اليوم الأول بدون إعادة تصميم",
        },
      }),
    },
    skills: {
      heading: "أدواتي التقنية.",
      categories: [
        { title: "اللغات", items: ["TypeScript", "JavaScript", "Python", "SQL", "Java"] },
        { title: "الواجهة الأمامية", items: ["React", "Next.js", "Astro", "HTML5 / CSS3", "Tailwind CSS", "Bootstrap"] },
        { title: "الواجهة الخلفية", items: ["Node.js / Express", "NestJS", "Flask", "FastAPI", "REST APIs", "WebSockets"] },
        { title: "البيانات", items: ["PostgreSQL", "Prisma", "Azure Cosmos DB", "Supabase"] },
        { title: "الذكاء الاصطناعي والمراقبة", items: ["GenAI / LLMs", "Langfuse", "Prompt Engineering"] },
        { title: "DevOps والأدوات", items: ["Git / GitHub", "Docker", "CI/CD", "Linux / Bash", "Netlify"] },
        { title: "الممارسات", items: ["Unit / Integration / E2E Testing", "Clean Code", "Design Patterns", "Agile / Scrum", "OWASP Top 10", "Caching / Performance"] },
      ],
    },
    contact: {
      heading: "دعنا نبني شيئًا سريعًا.",
      intro: "منفتح على وظائف Full-Stack في ألمانيا — في المكان أو هجين أو عن بُعد — وعلى التعاون المستقل. أخبرني بما تبنيه.",
      footerNote: "تصميم وتطوير عدنان الخلاقي · آخن",
    },
    ui: {
      skipToContent: "انتقل إلى المحتوى",
      menu: "القائمة",
      close: "إغلاق",
      themeToggle: "تبديل الوضع الداكن",
      languageSwitcher: "اللغة",
      downloadCv: "السيرة الذاتية",
      viewCaseStudy: "اقرأ دراسة الحالة",
      liveSite: "زيارة الموقع",
      internalProject: "أداة داخلية — التفاصيل سرية",
      showMore: "عرض المزيد",
      showLess: "عرض أقل",
      copyEmail: "نسخ البريد",
      copied: "تم النسخ!",
      telemetry: { label: "هذه الصفحة، مُقاسة على جهازك:", loaded: "التحميل: {v}", weight: "الحجم المنقول: {v}", thirdParty: "طلبات لأطراف خارجية: {v}" },
      orWrite: "أو أرسل رسالة",
      backToWork: "كل الأعمال",
      nextProject: "المشروع التالي",
      caseStudy: {
        role: "الدور",
        timeframe: "المدة",
        stack: "التقنيات",
        results: "النتائج",
        confidential: "أداة داخلية. الشاشات والبيانات مُخفاة الهوية.",
      },
      contactFormNameLabel: "الاسم",
      contactFormEmailLabel: "البريد الإلكتروني",
      contactFormMessageLabel: "الرسالة",
      contactFormSubmitLabel: "إرسال الرسالة",
      contactFormSending: "جارٍ الإرسال...",
      contactFormRequiredError: "هذا الحقل مطلوب.",
      contactFormEmailInvalidError: "يرجى إدخال بريد إلكتروني صالح.",
      contactFormSuccess: "تم إرسال الرسالة بنجاح.",
      contactFormError: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    },
  },
};

export const getPortfolioContent = (locale: Locale): PortfolioContent => portfolioContent[locale];
