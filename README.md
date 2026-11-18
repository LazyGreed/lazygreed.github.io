# Living Notebook — Independent Engineering & AI Research Portfolio

An experimental, typography-led personal portfolio and research notebook built with React, TypeScript, Tailwind CSS, Motion, and custom SVG technical diagrams.

## Running Locally

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Running Tests & Verification

```bash
# Pure domain logic unit tests (Node built-in test runner via tsx)
npx --yes tsx --test src/lib/portfolioLogic.test.ts

# TypeScript check
npm run lint

# Production build
npm run build
```

## Editing Personal Information & Content

All personal metadata, links, projects, research graph edges, field notes, and background entries live in `src/data/` so updates require no component changes:

- `src/data/siteConfig.ts`: Wordmark, role, email, GitHub/LinkedIn/résumé URLs, optional production domain, and SEO metadata.
- `src/data/projects.ts`: Project summaries, repositories, technical focus tags, and 10-section case studies.
- `src/data/researchGraph.ts`: Research domains and domain-to-project relationships.
- `src/data/notes.ts`: Structured field note articles (headings, paragraphs, lists, code excerpts, tables, math formulas, inline diagrams, footnotes).
- `src/data/about.ts`: About narrative, exploration areas, editable background entries, and practice groups.

## Deploying

Build the static bundle with:

```bash
npm run build
```

Deploy the generated `dist/` directory to any static host configured with SPA fallback routing (`/* -> /index.html`).
