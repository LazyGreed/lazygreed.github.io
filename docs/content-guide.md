# Content Guide

All portfolio copy, case studies, research graph connections, and field notes
are stored in `src/data/` and validated by TypeScript (`npm run lint`) and the
regression suite (`npm test`).

## Site Identity and About Page

- **`src/data/siteConfig.ts`**: Update `wordmark`, `role`, `email`, `links`
  (`githubPrimary`, `githubSecondary`, `telegram`, `x`, `linkedin`),
  `productionDomain`, `seo`, and `colophon`. Keep `%s | Living Notebook` and
  `Living Notebook | ...` free of em dashes (`U+2014`).
- **`src/data/about.ts`**: Edit `headline`, `intro`, `explorationAreas`,
  `backgroundIntro`, `experience`, and `researchPrinciples` matching
  `AboutData` in `src/types/portfolio.ts`.

## Projects and Case Studies

Projects are split across `src/data/projects.ts` (foundational projects,
exported as `projects`) and `src/data/additionalProjects.ts`.

1. Add or update entries conforming to the `Project` interface in
   `src/types/portfolio.ts`.
2. If introducing a new `diagramType`, add it to the `Project['diagramType']`
   union in `src/types/portfolio.ts`, add at least 3 nodes in
   `src/data/projectFlows.ts`, and handle any custom schematic in
   `src/components/ProjectArtwork.tsx`.
3. Update `DOMAIN_PROJECT_RELATION_NOTES` in `src/data/researchGraph.ts` with
   `"<domainId>:<slug>"` descriptions for each domain in `project.domains`.

## Research Graph

`src/data/researchGraph.ts` exports `researchDisciplines`, `researchDomains`,
`buildResearchEdges`, and `researchEdges`:

- Every `domain` in a project's `domains` array must produce a matching edge in
  `researchEdges`.
- `src/components/ResearchGraph.tsx` positions `DOMAIN_POSITIONS` and
  `DISCIPLINE_POSITIONS` statically and computes `PROJECT_POSITIONS` in the
  order of `projects`.

## Field Notes

Field notes are combined in `src/data/notes.ts` from four arrays:
`foundationalNotes` (in `notes.ts`), `recentNotes.ts`, `researchNotes.ts`, and
`extendedResearchNotes.ts`.

Each `FieldNote` supports structured `blocks`:

- `heading` (`level: 2 | 3`, unique `id`, `text`)
- `paragraph` (`text`)
- `list` (`ordered`, `items`)
- `code` (`language`, `caption`, `code`)
- `math` (`formula`, declarative `MathExpression` tuple, `caption`)
- `pullquote` (`quote`, optional `attribution`)
- `table` (`caption`, `headers`, `rows`)
- `chart` (`figureNumber`, `title`, `caption`, `panels` with zero-based `max`,
  `precision`, `unit`, `rows`, optional `interval` and `reference`)
- `flow` (`figureNumber`, `title`, `caption`, `layout: 'sequence' | 'branch'`,
  2 to 4 `steps`)
- `diagram` (`diagramKind`, `figureNumber`, `caption`)

## Verification Invariants Checked by `npm test`

Run `npm test` after any content edit. `src/lib/portfolioLogic.test.ts` enforces
all of the following structural rules:

- **Unique identities**: All `projects` have unique `slug` and `index` values;
  `featuredRank` values are `[1, 2, 3]`. All `fieldNotes` have unique `slug` and
  `index` values (`N-01` through `N-27`, currently 27 notes total).
- **Graph and cross-links**: Every `(project.slug, domain)` pair has an edge in
  `researchEdges`. Every `note.relatedProjectSlugs` entry and internal
  `/work/...` or `/notes/...` reference points to an existing slug. Footnote
  external URLs must start with `https://`.
- **Project completeness**: Every project has a non-empty `tagline`, exactly 3
  `highlights` (`value`, `label`, `detail`), and at least 3 steps in
  `projectFlows[project.diagramType]`.
- **Note completeness**: Every note has at least 4 table-of-contents headings
  with unique `id`s, at least 3 minutes estimated reading time, at least 1
  footnote, exactly 3 `keyTakeaways`, and at least 3 unique `terms`.
- **Figures and tables**: Every note has at least 2 figures (`diagram`,
  `chart`, or `flow`) numbered sequentially as `FIG. NXX.1`, `FIG. NXX.2`, and
  so on (for example `N-03` uses `FIG. N03.1`). Chart `panel.max` is finite and
  positive, all row values and intervals lie within `[0, panel.max]`, and table
  rows match header column counts.
- **Math blocks**: Every `math` block has a non-empty `formula` and `caption`
  and renders valid `<math display="block">` MathML with `<semantics>` and
  `<annotation encoding="text/plain">`.
- **Typography hygiene**: Serialized `siteConfig`, `projects`, `fieldNotes`,
  `researchDisciplines`, `researchDomains`, `researchEdges`, and `aboutData`
  contain zero em dashes (`U+2014`).
