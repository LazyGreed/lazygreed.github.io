# Architecture Guide

This document describes the routing, component layout, data model, figure
rendering, accessibility guarantees, and build hygiene of Living Notebook.

## Routing and Shell

The application is a single-page React 19 app mounted in `src/main.tsx` and
configured in `src/App.tsx`:

- `MotionConfig reducedMotion="user"` respects OS-level reduced-motion
  preferences globally.
- `BrowserRouter` handles routes `/`, `/work`, `/work/:slug`, `/notes`,
  `/notes/:slug`, `/about`, and a catch-all `*` mapped to
  `src/pages/NotFoundPage.tsx`.
- `ScrollRestoration` scrolls to hash targets when present or resets scroll
  position to the top on route changes.
- `AppShell` renders a skip link (`#main-content`), `SiteHeader`, `main`,
  `SiteFooter`, and the global `CommandMenu` (`Cmd+K` / `Ctrl+K`).

## Component Architecture

UI components live under `src/components/`:

- **Navigation and Metadata**: `SiteHeader.tsx`, `MobileNavigation.tsx`,
  `CommandMenu.tsx`, `SiteFooter.tsx`, `SeoHead.tsx`, and
  `EditorialContainer.tsx`.
- **Interactive Visualizations**:
  - `HeroStatement.tsx` and `HeroVisualization.tsx`: Five-stage clockwise
    research loop (`QUESTION`, `MODEL`, `BUILD`, `TEST`, `REFINE`) around a
    central `INSIGHT` core.
  - `ResearchGraph.tsx`: Three-column SVG map (`Research Domains ->
    Implementations -> Disciplines`) with Bezier corridor curves, a synchronized
    `Index List` text mode, a compact mobile node map, and a live inspector
    panel.
  - `ProjectArtwork.tsx` and `diagrams/ProjectArchitectureDiagram.tsx`:
    Schematic project thumbnails and 3-node interactive architecture
    walkthroughs.
- **Article Figures and Math**:
  - `MathFormula.tsx`: Renders `MathFormula` (display block) and `InlineMath`
    (inline) using native browser MathML.
  - `TechnicalFigure.tsx`: Shared figure frame with figure number, kind label,
    and figcaption.
  - `diagrams/ResearchNoteFigure.tsx`: Renders `ResearchChartFigure`
    (horizontal bar and interval charts) and `ResearchFlowFigure` (sequence and
    branch diagrams).
  - `diagrams/NoteInlineDiagram.tsx`: Renders conceptual diagrams
    (`ocr-pipeline`, `agent-handoff`, `memory-recurrence`,
    `script-complexity`).

Pure filtering, lookup, selection, reading-time, table-of-contents, and
command-search functions live in `src/lib/portfolioLogic.ts` and are
unit-tested in `src/lib/portfolioLogic.test.ts`.

## Data-Driven Content Model

All TypeScript interfaces are defined in `src/types/portfolio.ts`, and all
content lives in `src/data/`:

- `src/data/siteConfig.ts`: Wordmark, role, contact email, social links, SEO
  defaults, and colophon.
- `src/data/about.ts`: Narrative introduction, exploration areas, background
  timeline, and research principles.
- `src/data/projects.ts` and `src/data/additionalProjects.ts`: 14 project case
  studies (`Project[]`).
- `src/data/projectFlows.ts`: 3-step component breakdowns
  (`Record<Project['diagramType'], ...>`) shared by `ProjectArtwork` and
  `ProjectArchitectureDiagram`.
- `src/data/researchGraph.ts`: 4 disciplines, 7 domains, and
  `buildResearchEdges(projects)`.
- `src/data/notes.ts`, `src/data/recentNotes.ts`, `src/data/researchNotes.ts`,
  and `src/data/extendedResearchNotes.ts`: 27 structured `FieldNote` articles.

## Native MathML and SVG Figures

`src/components/MathFormula.tsx` builds explicit MathML DOM nodes
(`<math xmlns="http://www.w3.org/1998/Math/MathML">`, `<semantics>`,
`<annotation encoding="text/plain">`) from declarative `MathExpression` tuples
rather than injecting raw HTML or parsing arbitrary text at runtime.

- Block equations are wrapped in `.math-scroll` (`tabIndex={0}`,
  `role="region"`) so narrow viewports scroll horizontally inside the figure
  without overflowing the page.
- Inline mathematical labels inside HTML figures (such as `memory-recurrence` in
  `NoteInlineDiagram.tsx`) use `InlineMath` in HTML rather than plain
  underscore text inside `<svg>`.
- Vector subscripts in `ProjectArtwork.tsx` (for example `S_0`, `c_0`) use SVG
  `<tspan baselineShift="sub">`.

## Accessibility and Contrast Guarantees

- **WCAG AA Contrast**: Body text (`#17191B` on `#F7F7F2`) achieves `16.40:1`,
  secondary text (`#656A67` on `#F7F7F2`) achieves `5.13:1`, primary cobalt
  (`#485BFF` on `#F7F7F2`) achieves `4.64:1`, and `#3548D5` replaces `#485BFF`
  for small text on `#EFEFE8` (`5.98:1`).
- **Keyboard Focus**: Interactive SVG nodes in `HeroVisualization.tsx` and
  `ResearchGraph.tsx` manage explicit `focusedId` / `focusedKey` state and
  render `#485BFF` `strokeWidth="2"` focus indicators at full opacity.
- **Dialogs and Focus Traps**: `CommandMenu.tsx` and `MobileNavigation.tsx`
  trap `Tab` and `Shift+Tab` focus inside the open dialog, close on `Escape`,
  and restore focus to the invoking trigger on close.
- **Tap Targets and Landmarks**: Buttons, toggles, and mobile controls enforce
  at least `44px` minimum height, and `WorkPage.tsx` / `NotesPage.tsx` provide
  explicit reset actions on empty filter states.

## Vendored Dependencies

`package.json` and `package-lock.json` pin
`"picomatch": "file:./vendor/picomatch-4.0.8.tgz"` via both `devDependencies`
and `overrides`. This patched tarball mitigates CVE-2026-112366 (repeated
extglob ReDoS bypasses) while upstream npm remains on `4.0.7`. Do not delete
`vendor/picomatch-4.0.8.tgz` or remove the override;
`src/lib/portfolioLogic.test.ts` runs regression checks against adversarial
extglob patterns on every `npm test`.
