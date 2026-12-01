import type { ImageMetadata } from "astro";
import type { Locale } from "../lib/i18n";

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
  year: number;
  stacks: string[];
  featured?: boolean;
  url?: string;
  repoUrl?: string;
  /** Screenshot imported from src/assets/projects/<id>/… (shown inside a browser frame). */
  cover?: ImageMetadata;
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
  phone: "",
  githubUrl: "https://github.com/3dnan97",
  linkedinUrl: "https://www.linkedin.com/in/3dnan997/",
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
    id: "data-explorer",
    year: 2025,
    featured: true,
    internal: true,
    displayUrl: "internal · data-explorer",
    stacks: ["JavaScript", "Flask", "Cosmos DB", "WebSockets", "Bootstrap"],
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
    url: "https://ygcoffee.netlify.app",
    stacks: sharedStacks,
  },
  {
    id: "react-prototype",
    year: 2025,
    internal: true,
    stacks: ["React", "TypeScript", "SCSS", "Bootstrap", "Framer Motion"],
  },
  {
    id: "portfolio-site",
    year: 2026,
    stacks: ["Astro", "TypeScript", "React", "CSS", "Netlify"],
  },
];

const buildProjects = (text: Record<string, ProjectText>): Project[] =>
  projectBase.map((base) => ({ ...base, ...text[base.id] }));

/* ─────────────────────────────────────────────────────────────
   Content per locale
   ───────────────────────────────────────────────────────────── */

const portfolioContent: Record<Locale, PortfolioContent> = {
  en: {
    locale: "en",
    direction: "ltr",
    pageTitle: "Adnan Al-Khlaki — Frontend-leaning Full-Stack Developer",
    metaDescription:
      "Frontend-leaning full-stack developer in Aachen, Germany. I build fast, accessible web apps — and make slow ones fast.",
    nav: {
      work: "Work",
      experience: "Experience",
      about: "About",
      skills: "Skills",
      contact: "Contact",
    },
    identity: {
      ...sharedIdentity,
      role: "Frontend-leaning Full-Stack Developer",
      location: "Aachen, Germany",
    },
    hero: {
      name: "Adnan Al-Khlaki",
      tagline: "I build fast, accessible web apps — and make *slow ones fast.*",
      summary:
        "Junior full-stack developer based in Aachen, focused on frontend. Shipping production tools at FEV Europe and bilingual client sites — backed by real, measured performance gains.",
      availability: "Open to junior frontend & full-stack roles",
      ctaWork: "See selected work",
      ctaContact: "Get in touch",
      trace: {
        title: "perf.log",
        caption: "Measured in production — not a benchmark.",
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
      work: "01 — Selected work",
      experience: "02 — Experience",
      about: "03 — About",
      skills: "04 — Toolkit",
      contact: "05 — Contact",
    },
    about: {
      heading: "Building usable, production-ready web applications.",
      paragraphs: [
        "I'm a junior full-stack developer based in Aachen - frontend is where I spend most of my time, but I'm comfortable going deep into the backend when the problem calls for it.",
        "I'm currently completing my bachelor thesis at FEV Europe GmbH while finishing my B.Sc. in Computer Science at FH Aachen.",
        "My thesis is on GenAI observability - figuring out how to make LLM behavior in real systems visible, measurable, and actually useful to act on.",
      ],
      // TODO(content): add German level, work permit status and availability date — German employers look for these.
      facts: [
        { label: "Based in", value: "Aachen, Germany" },
        { label: "Education", value: "B.Sc. Computer Science, FH Aachen" },
        { label: "Focus", value: "Frontend · Performance · GenAI tooling" },
        { label: "Languages", value: "Arabic · English · German" },
      ],
    },
    experience: {
      heading: "Where I’ve built things.",
      items: [
        {
          title: "Bachelor Thesis: GenAI Observability & Monitoring",
          company: "FEV Europe GmbH",
          period: "Jan 2026 - Present (Planned Jun 2026)",
          stack: ["Python", "Langfuse", "LLMs", "Telemetry"],
          bullets: [
            "Investigated practical approaches to track, evaluate, and explain LLM pipeline behavior in production.",
            "Assessed observability tooling such as Langfuse for tracing, latency, and feedback visibility.",
            "Built a telemetry SDK prototype and integrating it into internal workflows.",
            "Designed a unified telemetry model for usage, latency, and feedback signals.",
          ],
        },
        {
          title: "Full-Stack Developer — Working Student (External at FEV)",
          company: "RWTH MMP (Employer of Record) · FEV Europe GmbH (Workplace)",
          period: "Sep 2025 - Jan 2026",
          stack: ["JavaScript", "Flask", "Python", "REST"],
          bullets: [
            "Optimized a backend-heavy review pipeline, reducing analysis runtime from ~4.5 min to ~1 min by parallelizing independent AI/API calls.",
            "Integrated chat-based exploration features for AI-generated reports and analysis outputs.",
            "Maintained and refined responsive UI components (complex steppers and proprietary workflows) across 10+ internal tools in total across internship + working-student periods.",
            "Reviewed code, refactored Flask components and improved API interaction performance for analysis pipelines.",
          ],
        },
        {
          title: "Full-Stack Developer — Intern",
          company: "FEV Europe GmbH",
          period: "Apr 2025 - Aug 2025",
          stack: ["JavaScript", "Flask", "Cosmos DB", "WebSockets", "React"],
          bullets: [
            "Built an end-to-end internal finder tool with map visualizations, advanced filtering, and skeleton loaders.",
            "Cut initial page load from 5-9s down to ~1.5s through server-side pagination and optimized data handling.",
            "Reduced pagination latency from ~1.5s to nearly <0.2s using client-side caching and prefetching strategies.",
            "Resolved timeout issues by moving long-running checks to background Python threads and sending progress updates via WebSocket.",
            "Implemented dynamic backend querying with chunked/streamed responses for large filtered datasets.",
            "Prototyped a React-based pilot to evaluate migration paths from vanilla JavaScript.",
            "Supported onboarding of new team members into internal tools and workflows.",
          ],
        },
      ],
    },
    projects: {
      heading: "Things I’ve built.",
      lede: "Production tools used inside a global engineering company, and client sites that are live today.",
      moreHeading: "More projects",
      items: buildProjects({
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
          metric: { value: "EN + AR", label: "from a single content source" },
        },
        "react-prototype": {
          title: "GenAIHub Prototype",
          summary:
            "React + Vite prototype of an internal homepage to evaluate migrating from static HTML/vanilla JS to reusable components and routing.",
          impact:
            "De-risked the migration decision by proving a maintainable component + routing structure (layouts, breadcrumbs) for faster iteration",
          badge: "Internal · FEV Europe GmbH",
        },
        "data-explorer": {
          title: "Internal Data Explorer",
          summary: "Tool that makes large datasets browsable through maps, filters, and tables—turning hidden data into quick insights.",
          impact:
            "Load time reduced from 5-9s down to ~1.5s with server-side optimizations, then pagination latency cut from ~1.5s to <0.2s with client-side caching and background prefetching.",
          metric: { value: "5–9s → 1.5s", label: "initial load" },
          badge: "Internal · FEV Europe GmbH",
        },
        "portfolio-site": {
          title: "This Portfolio",
          summary:
            "A multi-language portfolio built with Astro that manages all content from a single typed source, with full RTL support and a light/dark theme.",
          impact: "Reusable content structure with central content management enabling instant, error-free updates across all languages",
        },
      }),
    },
    skills: {
      heading: "My toolkit.",
      categories: [
        { title: "Frontend", items: ["JavaScript", "TypeScript", "React", "HTML5 / CSS3", "Tailwind CSS", "Bootstrap", "Astro"] },
        { title: "Backend", items: ["Python", "Flask", "Java", "REST APIs"] },
        { title: "Data & Infra", items: ["Azure Cosmos DB", "PostgreSQL", "WebSockets", "Caching / Performance", "Concurrency"] },
        { title: "Tools & Other", items: ["Git / GitHub", "Netlify", "Linux / Bash", "GenAI / LLMs", "Agile / Scrum"] },
        { title: "Also familiar with", items: ["Node.js / Express", "Figma", "Docker"] },
      ],
    },
    contact: {
      heading: "Let’s build something fast.",
      intro: "Open to junior frontend or full-stack roles, freelance collaborations, or a good conversation about something meaningful you’re building.",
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
    pageTitle: "Adnan Al-Khlaki — Frontend-orientierter Full-Stack-Entwickler",
    metaDescription:
      "Frontend-orientierter Full-Stack-Entwickler in Aachen. Ich baue schnelle, barrierefreie Webanwendungen — und mache langsame schnell.",
    nav: {
      work: "Projekte",
      experience: "Erfahrung",
      about: "Über mich",
      skills: "Skills",
      contact: "Kontakt",
    },
    identity: {
      ...sharedIdentity,
      role: "Frontend-orientierter Full-Stack-Entwickler",
      location: "Aachen, Deutschland",
    },
    hero: {
      name: "Adnan Al-Khlaki",
      tagline: "Ich baue schnelle, barrierefreie Web-Apps — und mache *langsame schnell.*",
      summary:
        "Junior-Full-Stack-Entwickler in Aachen mit Schwerpunkt Frontend. Produktive Tools bei der FEV Europe und zweisprachige Kundenprojekte — mit echten, gemessenen Performance-Gewinnen.",
      availability: "Offen für Junior-Frontend- & Full-Stack-Stellen",
      ctaWork: "Ausgewählte Projekte",
      ctaContact: "Kontakt aufnehmen",
      trace: {
        title: "perf.log",
        caption: "In Produktion gemessen — kein Benchmark.",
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
      work: "01 — Ausgewählte Projekte",
      experience: "02 — Erfahrung",
      about: "03 — Über mich",
      skills: "04 — Toolkit",
      contact: "05 — Kontakt",
    },
    about: {
      heading: "Entwicklung benutzerfreundlicher, produktionsreifer Webanwendungen.",
      paragraphs: [
        "Ich bin Junior Full-Stack-Entwickler in Aachen - Frontend ist mein Hauptfeld, aber ich gehe auch gerne tiefer ins Backend, wenn das Problem es verlangt.",
        "Derzeit schreibe ich meine Bachelorarbeit bei der FEV Europe GmbH und schließe gleichzeitig mein Bachelorstudium der Informatik an der FH Aachen ab.",
        "Meine Abschlussarbeit befasst sich mit der Beobachtbarkeit von GenAI - es geht darum, herauszufinden, wie man das Verhalten von LLMs in realen Systemen sichtbar und messbar machen und so nutzen kann, dass man darauf reagieren kann.",
      ],
      // TODO(content): Deutschniveau, Arbeitserlaubnis und Verfügbarkeit ergänzen.
      facts: [
        { label: "Standort", value: "Aachen, Deutschland" },
        { label: "Studium", value: "B.Sc. Informatik, FH Aachen" },
        { label: "Fokus", value: "Frontend · Performance · GenAI-Tooling" },
        { label: "Sprachen", value: "Arabisch · Englisch · Deutsch" },
      ],
    },
    experience: {
      heading: "Wo ich Dinge gebaut habe.",
      items: [
        {
          title: "Bachelorarbeit: GenAI Observability & Monitoring",
          company: "FEV Europe GmbH",
          period: "01.2026 - Heute (Geplanter Abschluss 06.2026)",
          stack: ["Python", "Langfuse", "LLMs", "Telemetrie"],
          bullets: [
            "Untersuchung praktischer Ansätze, um LLM-Pipelines in Produktion nachvollziehbar zu messen, zu bewerten und erklärbar zu machen.",
            "Bewertung von Observability-Werkzeuge wie Langfuse für Tracing, Latenz und Feedback-Transparenz.",
            "Integration von einem Telemetrie-SDK-Prototypen entwickelt und in interne Workflows.",
            "Entwerfen eines einheitlichen Telemetrie-Modells für Nutzungs-, Latenz- und Feedback-Signale.",
          ],
        },
        {
          title: "Full-Stack Developer — Werkstudent (extern bei FEV)",
          company: "RWTH MMP (Arbeitgeber) · FEV Europe GmbH (Einsatzort)",
          period: "09.2025 - 01.2026",
          stack: ["JavaScript", "Flask", "Python", "REST"],
          bullets: [
            "Optimierung einer backend-lastigen interne Review-Pipeline und Reduzierung der Analyselaufzeit durch Parallelisierung unabhängiger AI/API-Aufrufe von ~4,5 Minuten auf ~1 Minute.",
            "Integration von Chatbasierte Explorationsfunktionen für AI-generierte Reports und Analyseergebnisse.",
            "Umsetzung, weiterentwicklung und Wartung von Responsive UI-Komponenten (komplexe Stepper und proprietäre Workflows) über insgesamt 10+ interne Tools aus Praktikums- und Werkstudentenphase.",
            "Code-Review, Refactoring von Flask-Komponenten und Verbesserung der API-Interaktionsleistung für Analyse-Pipelines",
          ],
        },
        {
          title: "Full-Stack Developer — Praktikum",
          company: "FEV Europe GmbH",
          period: "04.2025 - 08.2025",
          stack: ["JavaScript", "Flask", "Cosmos DB", "WebSockets", "React"],
          bullets: [
            "Umsetzung eines internen Finder-Tool end-to-end (Frontend + Backend) mit Kartenvisualisierung, erweitertem Filtering und Skeleton Loadern.",
            "Verkürzung der Ladezeit der Startseite von 5-9 Sekunden auf ~1,5 Sekunden durch serverseitige Paginierung und optimierte Datenverarbeitung.",
            "Reduzierung der Paginierungslatenz von ~1,5 Sekunden auf knapp unter 0,2 Sekunden durch clientseitige Caching- und Prefetching-Strategien.",
            "Timeout-Probleme durch die Verlagerung lang laufender Prüfungen in Python-Hintergrund-Threads und die Übermittlung von Fortschrittsmeldungen über WebSocket gelöst",
            "Dynamische Backend-Abfragen mit chunked/gestreamten Antworten für große, gefilterte Datensätze implementiert",
            "Entwicklung eines React-basierten Prototyps zur Bewertung von Migrationspfaden von Vanilla JavaScript.",
            "Unterstützung bei der Einarbeitung neuer Teammitglieder in interne Tools und Arbeitsabläufe.",
          ],
        },
      ],
    },
    projects: {
      heading: "Was ich gebaut habe.",
      lede: "Produktive Tools in einem globalen Engineering-Unternehmen und Kundenwebsites, die heute live sind.",
      moreHeading: "Weitere Projekte",
      items: buildProjects({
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
          metric: { value: "EN + AR", label: "aus einer Content-Quelle" },
        },
        "react-prototype": {
          title: "GenAIHub-Prototyp",
          summary:
            "React + Vite Prototyp einer internen Homepage zur Evaluierung der Migration von statischem HTML/Vanilla JS zu wiederverwendbaren Komponenten und Routing.",
          impact:
            "Migrationsentscheidung abgesichert durch Beweis einer wartbaren Komponenten- und Routing-Struktur (Layouts, Breadcrumbs) für schnellere Iteration",
          badge: "Intern · FEV Europe GmbH",
        },
        "data-explorer": {
          title: "Interner Data Explorer",
          summary:
            "Tool, das große Datensätze durch Karten, Filter und Tabellen durchsuchbar macht - und so verborgene Daten in schnelle Einblicke verwandelt.",
          impact:
            "Ladezeit durch serverseitige Optimierungen von 5–9 s auf ca. 1,5 s verkürzt, anschließend Paginierungs-Latenz durch clientseitiges Caching und Prefetching von ca. 1,5 s auf unter 0,2 s reduziert.",
          metric: { value: "5–9s → 1,5s", label: "initiale Ladezeit" },
          badge: "Intern · FEV Europe GmbH",
        },
        "portfolio-site": {
          title: "Dieses Portfolio",
          summary:
            "Ein mehrsprachiges Portfolio mit Astro, das alle Inhalte aus einer typisierten Quelle verwaltet — inklusive RTL-Unterstützung und Light/Dark-Theme.",
          impact: "Wiederverwendbare Inhaltsstruktur mit zentraler Inhaltsverwaltung, die sofortige und fehlerfreie Aktualisierungen in allen Sprachen ermöglicht",
        },
      }),
    },
    skills: {
      heading: "Mein Toolkit.",
      categories: [
        { title: "Frontend", items: ["JavaScript", "TypeScript", "React", "HTML5 / CSS3", "Tailwind CSS", "Bootstrap", "Astro"] },
        { title: "Backend", items: ["Python", "Flask", "Java", "REST APIs"] },
        { title: "Daten & Infrastruktur", items: ["Azure Cosmos DB", "PostgreSQL", "WebSockets", "Caching / Performance", "Concurrency"] },
        { title: "Tools & Weitere", items: ["Git / GitHub", "Netlify", "Linux / Bash", "GenAI / LLMs", "Agile / Scrum"] },
        { title: "Zusätzliche Kenntnisse", items: ["Node.js / Express", "Figma", "Docker"] },
      ],
    },
    contact: {
      heading: "Lass uns etwas Schnelles bauen.",
      intro: "Ich bin offen für Junior-Frontend- oder Full-Stack-Rollen, Freelance-Zusammenarbeit oder ein gutes Gespräch über ein sinnvolles Produkt.",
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
    pageTitle: "عدنان الخلاقي — مطوّر واجهات أمامية و Full-Stack",
    metaDescription: "مطوّر Full-Stack في آخن، ألمانيا، بتركيز على الواجهة الأمامية. أبني تطبيقات ويب سريعة وسهلة الوصول.",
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
      role: "مطوّر واجهات أمامية مع خبرة Full-Stack",
      location: "آخن، ألمانيا",
    },
    hero: {
      name: "عدنان الخلاقي",
      tagline: "أبني تطبيقات ويب سريعة وسهلة الوصول — *وأجعل البطيء منها سريعًا.*",
      summary: "مطوّر Full-Stack في آخن بتركيز على الواجهة الأمامية، وأهتم بالتنفيذ النظيف والواجهات الواضحة.",
      availability: "متاح لفرص Junior Frontend و Full-Stack",
      ctaWork: "شاهد أعمالي",
      ctaContact: "تواصل معي",
      trace: {
        title: "perf.log",
        caption: "أرقام مُقاسة في بيئة الإنتاج.",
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
      work: "01 — أعمال مختارة",
      experience: "02 — الخبرة",
      about: "03 — نبذة",
      skills: "04 — الأدوات",
      contact: "05 — تواصل",
    },
    about: {
      heading: "بناء تطبيقات ويب قابلة للاستخدام وجاهزة للإنتاج.",
      paragraphs: [
        "أنا مطوّر Full-Stack في آخن، أركز بشكل كبير على الواجهة الأمامية ولدي شغف لبناء واجهات نظيفة وسهلة الاستخدام.",
        "أنا حالياً أكتب رسالة البكالوريوس في شركة FEV Europe GmbH بينما أكمل درجة البكالوريوس في علوم الحاسوب في FH Aachen.",
        "تركز رسالتي على مراقبة GenAI - تتبع، تقييم، وفهم سلوك LLM في أنظمة العالم الحقيقي.",
      ],
      facts: [
        { label: "المقر", value: "آخن، ألمانيا" },
        { label: "الدراسة", value: "بكالوريوس علوم الحاسوب، FH Aachen" },
        { label: "التركيز", value: "الواجهة الأمامية · الأداء · أدوات GenAI" },
        { label: "اللغات", value: "العربية · الإنجليزية · الألمانية" },
      ],
    },
    experience: {
      heading: "أين قمت ببناء المنتجات.",
      items: [
        {
          title: "رسالة البكالوريوس: مراقبة وتتبع GenAI",
          company: "FEV Europe GmbH",
          period: "15 يناير 2026 - الآن (العقد حتى 14 يونيو 2026)",
          stack: ["Python", "Langfuse", "LLMs", "Telemetry"],
          bullets: [
            "محور البحث: دراسة أساليب عملية لتتبّع سلوك مسارات LLM في الإنتاج وقياسه وشرحه بشكل واضح.",
            "تقييم المنصات: تقييم أدوات المراقبة مثل Langfuse لتحسين تتبع التنفيذ ورؤية الكمون والتغذية الراجعة.",
            "التنفيذ: بناء نموذج أولي لـ SDK تليمترية ودمجه في مسارات عمل داخلية.",
            "معمارية البيانات: تصميم نموذج تليمترية موحّد لإشارات الاستخدام والكمون والتغذية الراجعة.",
          ],
        },
        {
          title: "مطوّر واجهات أمامية — عمل طالب (خارجي لدى FEV)",
          company: "RWTH MMP (صاحب العقد) · FEV Europe GmbH (مكان العمل)",
          period: "15 سبتمبر 2025 - 14 يناير 2026",
          stack: ["JavaScript", "Flask", "Python", "REST"],
          bullets: [
            "هندسة الأداء: تحسين مسار مراجعة داخلي كثيف على مستوى الـBackend وتقليص زمن التحليل من ~4.5 دقائق إلى ~1 دقيقة عبر موازاة الاستدعاءات المستقلة لـ AI/API.",
            "ملكية الميزة: دمج ميزات الاستكشاف عبر المحادثة للتقارير الناتجة بالذكاء الاصطناعي ومخرجات التحليل.",
            "أثر متعدد الأدوات: صيانة وتطوير مكونات واجهة responsive (Stepper معقد وعمليات داخلية خاصة) عبر 10+ أدوات داخلية إجمالًا خلال فترتي التدريب وعمل الطالب.",
            "جودة الـBackend: إعادة هيكلة مكونات Flask وتحسين أداء التفاعل مع API ضمن مسارات التحليل.",
          ],
        },
        {
          title: "مطوّر واجهات أمامية — تدريب",
          company: "FEV Europe GmbH",
          period: "14 أبريل 2025 - 29 أغسطس 2025",
          stack: ["JavaScript", "Flask", "Cosmos DB", "WebSockets", "React"],
          bullets: [
            "تطوير Full-Stack: بناء أداة Finder داخلية بشكل متكامل (Frontend + Backend) مع خرائط، فلاتر متقدمة، وSkeleton Loaders.",
            // TODO(content): EN says ~1.5s → <0.2s; this line says ~0ms. Align the numbers.
            "تحسين الكمون: خفض الكمون المحسوس في pagination من ~1.5 ثانية إلى ما يقارب 0ms عبر caching وprefetching.",
            "أنظمة لحظية: معالجة مشاكل timeout بنقل الفحوصات طويلة المدة إلى خيوط Python في الخلفية مع بث التقدم عبر WebSocket (Socket.IO).",
            "مسار البيانات: تنفيذ استعلام Backend ديناميكي مع استجابات chunked/streaming لبيانات كبيرة بعد التصفية.",
            "نمذجة معمارية: إنشاء نموذج React تجريبي (تنقل + واجهة محادثة) لتقييم مسار الانتقال من Vanilla JavaScript.",
            "تمكين الفريق: دعم إدماج أعضاء جدد ضمن الأدوات الداخلية ومسارات العمل.",
          ],
        },
      ],
    },
    projects: {
      heading: "ما الذي قمت ببنائه.",
      lede: "أدوات إنتاجية داخل شركة هندسية عالمية، ومواقع لعملاء تعمل اليوم.",
      moreHeading: "مشاريع أخرى",
      items: buildProjects({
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
          metric: { value: "EN + AR", label: "من مصدر محتوى واحد" },
        },
        "react-prototype": {
          title: "نموذج GenAIHub الأولي",
          summary:
            "نموذج أولي React + Vite لواجهة داخلية لتقييم الانتقال من HTML/JavaScript الثابت إلى مكونات قابلة لإعادة الاستخدام والتوجيه.",
          impact: "قلّل درجة مخاطر قرار الانتقال بإثبات بنية مكونات وتوجيه قابلة للصيانة (تخطيطات وبطاقات أسفل) لتسريع التكرار",
          badge: "داخلي · FEV Europe GmbH",
        },
        "data-explorer": {
          title: "مستكشف بيانات داخلي",
          summary: "أداة عرض بيانات لسير عمل داخلي تجمع الخرائط والفلاتر والواجهات المعتمدة على الجداول.",
          // TODO(content): aligned with EN numbers — previously said ~50s → <1s.
          impact: "خفض زمن التحميل من 5–9 ثوانٍ إلى ~1.5 ثانية، وزمن التنقل بين الصفحات من ~1.5 ثانية إلى أقل من 0.2 ثانية.",
          metric: { value: "5–9s → 1.5s", label: "التحميل الأولي" },
          badge: "داخلي · FEV Europe GmbH",
        },
        "portfolio-site": {
          title: "هذا المعرض",
          summary: "معرض أعمال متعدد اللغات مبني بـ Astro، يدير كل المحتوى من مصدر واحد مع دعم كامل للعربية (RTL) ووضع داكن.",
          impact: "بنية محتوى قابلة لإعادة الاستخدام تدعم لغات متعددة من اليوم الأول بدون إعادة تصميم",
        },
      }),
    },
    skills: {
      heading: "أدواتي التقنية.",
      categories: [
        { title: "الواجهة الأمامية", items: ["JavaScript", "TypeScript", "React", "HTML5 / CSS3", "Tailwind CSS", "Bootstrap", "Astro"] },
        { title: "الواجهة الخلفية", items: ["Python", "Flask", "Java", "REST APIs"] },
        { title: "البيانات والبنية التحتية", items: ["Azure Cosmos DB", "PostgreSQL", "WebSockets", "Caching / Performance", "Concurrency"] },
        { title: "الأدوات وأخرى", items: ["Git / GitHub", "Netlify", "Linux / Bash", "GenAI / LLMs", "Agile / Scrum"] },
        { title: "معرفة إضافية", items: ["Node.js / Express", "Figma", "Docker"] },
      ],
    },
    contact: {
      heading: "دعنا نبني شيئًا سريعًا.",
      intro: "منفتح على فرص Junior Frontend أو Full-Stack، أو تعاون مستقل، أو حتى نقاش جيد حول منتج مفيد تعمل عليه.",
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
