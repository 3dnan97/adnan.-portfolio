# Portfolio Site (Astro)

Personal portfolio of Adnan Al-Khlaki — built with Astro, trilingual (English, German, Arabic with full RTL), light/dark theme, and case-study pages.

## Stack

- **Astro 6** (static output) with scoped component CSS and a token-based design system (`src/styles/tokens.css`)
- **React** only where interactivity is needed (contact form)
- **Astro Fonts API** — fonts are downloaded at build time and self-hosted (no Google Fonts CDN)
- **Content collections** for long-form case studies (Markdown)

## Project structure

```text
src/
├── styles/            tokens.css (colours, type, spacing, dark theme) + global.css
├── data/portfolio.ts  all homepage copy for en/de/ar (single typed source)
├── content/work/      case studies: <locale>/<project-id>.md
├── content.config.ts  case-study schema
├── lib/               i18n helpers, case-study helpers, text helpers
├── layouts/           BaseLayout (head/SEO/theme/header/footer)
├── views/             Home.astro + CaseStudy.astro (shared by every locale)
├── pages/             thin route files: /, /de/, /ar/, /[locale]/work/[slug]/
└── components/
    ├── astro/         Hero, PerfTrace, ProjectsShell, FeaturedProject, BrowserFrame, …
    └── react/         ContactForm
docs/case-study-template.md   how to add a case study
```

## Editing content

- **Homepage text** → `src/data/portfolio.ts`. Locale-independent project data (stack, URL, year, `featured`) is defined once in `projectBase`; each locale only holds its text.
- **Project screenshots** → put them in `src/assets/projects/<id>/`, `import` them in `portfolio.ts` and set `cover`. Until then a wireframe placeholder is shown.
- **CV** → put the PDF in `public/cv/` and set `identity.cvUrl` per locale. The "Download CV" buttons appear automatically.
- **Case studies** → see `docs/case-study-template.md`. A case study appears on the homepage for every locale that has the Markdown file.
- **Domain** → set `site` in `astro.config.mjs` to enable canonical URLs and absolute `hreflang` links.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site → ./dist/
npm run preview    # preview the build
npx astro check    # type-check .astro/.ts files
```

Environment: `PUBLIC_WEB3FORMS_ACCESS_KEY` for the contact form.
