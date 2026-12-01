# Portfolio refresh — December 2026

## Rationale
Retain the paper / ink / cobalt editorial design, original hero, diagrams and navigation. Lead with the Machine Learning Engineer role and three substantial cases; expose the complete archive without making the home page a gallery of identical cards. Highlight measured outcomes, baselines, limitations and project status. Replace technology inventories with research principles. Increase supporting text to 14px and normal body text to 17px at the default root size. Graphite changes from #737775 to #656A67 (4.23:1 to 5.13:1 on paper; 4.77:1 on paper-alt). Keep #F7F7F2, #17191B and #485BFF as signature colors.

## References consulted
- [October 2026 AI portfolio hiring analysis](https://www.toknjobs.com/blog/how-to-build-an-ai-portfolio): evidence of production work, evaluation and role-relevant depth (vendor job-posting sample, not universal hiring statistics).
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [text resize](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html): accessible type, contrast and responsive layouts.
- [Google Web Vitals](https://web.dev/articles/vitals): loading, responsiveness and stability. Keep lightweight SVGs; do not claim performance gains without measurement.
- [Quintet](https://github.com/LazyGreed/quintet), [OCR Foundry](https://github.com/0x1d1e/ocr-foundry), [Agyva](https://github.com/0x1d1e/agyva): public project sources.
- FTC-Struct case and note: FinTech OCR draft PR #88 as updated 2026-12-01; restricted research source. Confirm permission to disclose results before merging/deploying the portfolio.

## Review checklist
- Run `npm ci`, `npm run lint`, `npx tsx --test src/lib/portfolioLogic.test.ts`, `npm run build`.
- Verify mobile 320/390px, tablet 768px, desktop 1440px, and 200% zoom. The graph has a contained scroll region and a text index alternative.
- Keyboard-check project links, graph selection, filters, command menu, focus and reduced motion.
- Confirm restricted-source project summaries and unpublished FTC-Struct results are appropriate for public display. New cases do not link to restricted repositories.
- Measure Lighthouse and field Core Web Vitals after preview deployment; no scores are asserted here.
