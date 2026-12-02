<div align="center">

<img
  src="public/favicon.svg"
  alt="Living Notebook monogram"
  width="56"
  height="56"
/>

# Living Notebook

Machine learning engineering portfolio and research notebook covering document
AI, compact language models, Khmer speech systems, and verifiable AI-agent
workflows.

![React 19](https://img.shields.io/badge/React-19-485BFF?style=flat-square&logo=react&logoColor=F7F7F2)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0-17191B?style=flat-square&logo=typescript&logoColor=F7F7F2)
![Vite 8](https://img.shields.io/badge/Vite-8.3-485BFF?style=flat-square&logo=vite&logoColor=F7F7F2)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4.3-17191B?style=flat-square&logo=tailwindcss&logoColor=F7F7F2)
[![License: GPLv3](https://img.shields.io/badge/License-GPLv3-485BFF?style=flat-square)](LICENSE)

[Quick Start](#quick-start) · [Architecture](docs/architecture.md) ·
[Design System](#design-system) · [Content Guide](docs/content-guide.md) ·
[Deployment](#deployment)

</div>

## Overview

Living Notebook presents 14 machine-learning and systems case studies alongside
an interactive 3-column research landscape graph connecting domains,
implementations, and core disciplines. It also publishes 27 self-contained
field notes featuring structured data figures, native MathML equations, and
custom SVG schematics.

## Quick Start

Prerequisites: Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

The development server listens on port 3000 by default. Run verification
commands before building for production:

```bash
npm test
npm run lint
npm run build
```

- `npm test`: Runs the Node test suite via `tsx`
  (`src/lib/portfolioLogic.test.ts`).
- `npm run lint`: Runs `tsc --noEmit` across the project.
- `npm run build`: Outputs the static bundle to `dist/`.

## Project Structure

```text
.
├── docs/
│   ├── architecture.md
│   └── content-guide.md
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   └── diagrams/
│   ├── data/
│   ├── lib/
│   ├── pages/
│   └── types/
├── vendor/
│   └── picomatch-4.0.8.tgz
├── LICENSE
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

| Route | Page Component | Primary Data Sources |
| :--- | :--- | :--- |
| `/` | `src/pages/HomePage.tsx` | `src/data/projects.ts`, `src/data/notes.ts`, `src/data/researchGraph.ts` |
| `/work` | `src/pages/WorkPage.tsx` | `src/data/projects.ts`, `src/data/additionalProjects.ts`, `src/data/researchGraph.ts` |
| `/work/:slug` | `src/pages/CaseStudyPage.tsx` | `src/data/projects.ts`, `src/data/projectFlows.ts`, `src/data/notes.ts` |
| `/notes` | `src/pages/NotesPage.tsx` | `src/data/notes.ts`, `src/data/recentNotes.ts`, `src/data/researchNotes.ts`, `src/data/extendedResearchNotes.ts` |
| `/notes/:slug` | `src/pages/NoteArticlePage.tsx` | `src/data/notes.ts`, `src/data/projects.ts` |
| `/about` | `src/pages/AboutPage.tsx` | `src/data/about.ts`, `src/data/siteConfig.ts` |

## Design System

The palette pairs archival paper surfaces with dark ink and cobalt accents
calibrated for WCAG AA contrast. Typography uses `Instrument Sans` for UI and
headings, `Instrument Serif` for editorial emphasis, and `IBM Plex Mono` for
indices, metadata, and technical figures.

| Token | Hex | Role | Verified Contrast (WCAG AA) |
| :--- | :--- | :--- | :--- |
| Paper | `#F7F7F2` | Primary page background | Base surface |
| Paper Alt | `#EFEFE8` | Callouts, figure wells, and table headers | Secondary surface |
| Ink | `#17191B` | Primary body text and structural rules | `16.40:1` on Paper |
| Cobalt | `#485BFF` | Primary interactive accents and active states | `4.64:1` on Paper |
| Deep Cobalt | `#3548D5` | Links and small labels on `#EFEFE8` surfaces | `5.98:1` on Paper Alt, `6.43:1` on Paper |
| Graphite | `#656A67` | Secondary captions, metadata, and axis labels | `5.13:1` on Paper |
| Rules | `#DCDDD5` | Hairline borders and architectural dividers | Structural grid only |

## Documentation

- [Architecture Guide](docs/architecture.md): Routing, component hierarchy,
  native MathML and SVG figures, accessibility guarantees, and vendored
  dependency notes.
- [Content Guide](docs/content-guide.md): Step-by-step instructions for
  editing configuration, case studies, research graph edges, and field notes
  while satisfying all `npm test` invariants.

## Deployment

Run `npm run build` to generate the static `dist/` directory. Because the app
uses client-side routing via `BrowserRouter`, configure your host to fall back
unknown paths to `/index.html`:

- **Vercel**: Handled automatically by `vercel.json` (`/(.*) -> /index.html`).
- **GitHub Pages or static servers**: Configure a `404.html` or server rewrite
  rule that serves `index.html` for client routes.

## License

This repository is licensed under the GNU General Public License v3.0. See
[LICENSE](LICENSE) for the full license text.
