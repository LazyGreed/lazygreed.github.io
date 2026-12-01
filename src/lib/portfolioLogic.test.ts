import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MathFormula, InlineMath } from '../components/MathFormula';
import { NoteInlineDiagram } from '../components/diagrams/NoteInlineDiagram';
import { ProjectArtwork } from '../components/ProjectArtwork';
import {
  computeLandscapeSelectionState,
  computePmmTrajectory,
  computePolarPoint,
  estimateReadingMinutes,
  extractTableOfContents,
  filterNotes,
  filterProjects,
  getConnectedDisciplinesForProject,
  getConnectedDomainsForProject,
  getConnectedProjectsForDomain,
  getDomainsForDiscipline,
  getProjectsForDiscipline,
  RESEARCH_PROCESS_STAGES,
  searchCommandItems,
  getCommandScrollTop,
} from './portfolioLogic';
import { projects } from '../data/projects';
import { projectFlows } from '../data/projectFlows';
import { fieldNotes } from '../data/notes';
import {
  researchDisciplines,
  researchDomains,
  researchEdges,
} from '../data/researchGraph';

test('filterProjects returns the full project archive for "all" and filters accurately by domain', () => {
  const all = filterProjects(projects, 'all');
  assert.equal(all.length, projects.length);
  assert.equal(all.length, 14);

  const ocrProjects = filterProjects(projects, 'ocr');
  assert.deepEqual(
    ocrProjects.map((p) => p.slug),
    ['fintech-ocr', 'ocr-foundry', 'ftc-struct', 'khmerocr-portal'],
  );

  const agentProjects = filterProjects(projects, 'agent-systems');
  assert.deepEqual(
    agentProjects.map((p) => p.slug),
    ['murmur', 'quintet'],
  );
});

test('filterNotes filters notes by category or returns all', () => {
  assert.equal(filterNotes(fieldNotes, 'all').length, fieldNotes.length);
  const agentNotes = filterNotes(fieldNotes, 'Agent Systems');
  assert.equal(agentNotes.length, 4);
  assert.deepEqual(agentNotes.map((note) => note.index), ["N-02","N-06","N-18","N-19"]);
  assert.ok(agentNotes.some((note) => note.slug === 'investigating-bounded-communication-between-ai-agents'));
  assert.ok(agentNotes.some((note) => note.slug === 'measuring-agent-coordination-overhead'));
});

test('research graph lookup resolves bidirectional connections accurately', () => {
  const sysProjects = getConnectedProjectsForDomain('systems-engineering', researchEdges, projects);
  const slugs = sysProjects.map((entry) => entry.project.slug);
  assert.ok(slugs.includes('fintech-ocr'));
  assert.ok(slugs.includes('kanade'));
  assert.ok(slugs.includes('khmer-asr'));

  const ocrFoundryDomains = getConnectedDomainsForProject(
    'ocr-foundry',
    researchEdges,
    researchDomains,
  );
  assert.deepEqual(
    ocrFoundryDomains.map((entry) => entry.domain.id),
    ['ocr', 'developer-tooling'],
  );

  const ocrFoundryProject = projects.find((p) => p.slug === 'ocr-foundry')!;
  const ocrFoundryDisciplines = getConnectedDisciplinesForProject(
    ocrFoundryProject,
    researchDisciplines,
  );
  assert.deepEqual(
    ocrFoundryDisciplines.map((d) => d.id),
    ['language-perception', 'agents-tooling'],
  );
});

test('discipline helpers and computeLandscapeSelectionState highlight connected nodes accurately', () => {
  const langDomains = getDomainsForDiscipline('language-perception', researchDomains);
  assert.deepEqual(
    langDomains.map((d) => d.id),
    ['ocr', 'speech-recognition', 'speech-synthesis'],
  );

  const memoryProjects = getProjectsForDiscipline('memory-learning', projects);
  assert.deepEqual(
    memoryProjects.map((p) => p.slug),
    ['pmm', 'eidavyr', 'khmer-decision-lab'],
  );

  // Domain selection highlights connected projects and disciplines
  const ocrState = computeLandscapeSelectionState(
    { kind: 'domain', id: 'ocr' },
    projects,
    researchDomains,
    researchEdges,
  );
  assert.ok(ocrState.activeDomainIds.has('ocr'));
  assert.ok(ocrState.activeProjectSlugs.has('fintech-ocr'));
  assert.ok(ocrState.activeProjectSlugs.has('ocr-foundry'));
  assert.ok(!ocrState.activeProjectSlugs.has('pmm'));
  assert.ok(ocrState.activeDisciplineIds.has('language-perception'));
  assert.ok(ocrState.activeDisciplineIds.has('systems-engineering'));
  assert.ok(ocrState.activeDisciplineIds.has('agents-tooling'));

  // Project selection highlights all domains connected to that project
  const foundryState = computeLandscapeSelectionState(
    { kind: 'project', slug: 'ocr-foundry' },
    projects,
    researchDomains,
    researchEdges,
  );
  assert.deepEqual(Array.from(foundryState.activeDomainIds).sort(), [
    'developer-tooling',
    'ocr',
  ]);
  assert.deepEqual(Array.from(foundryState.activeProjectSlugs), ['ocr-foundry']);
  assert.deepEqual(Array.from(foundryState.activeDisciplineIds).sort(), [
    'agents-tooling',
    'language-perception',
  ]);
});

test('extractTableOfContents and estimateReadingMinutes handle note blocks', () => {
  const firstNote = fieldNotes.find((note) => note.slug === 'designing-efficient-khmer-ocr-architectures')!;
  const toc = extractTableOfContents(firstNote.blocks);
  assert.ok(toc.length >= 2);
  assert.equal(toc[0].id, 'geometry-of-stacked-clusters');

  const minutes = estimateReadingMinutes(firstNote.blocks);
  assert.ok(minutes >= 1);
});

test('computePmmTrajectory produces bounded deterministic state progression', () => {
  const trajectory = computePmmTrajectory();
  assert.equal(trajectory.length, 6);
  // Step 2 is low-novelty noise, so writeGate should be noticeably lower than Step 1
  assert.ok(trajectory[2].writeGate < trajectory[1].writeGate);
  // All memory slots stay bounded within [0, 1]
  for (const step of trajectory) {
    for (const val of step.memorySlots) {
      assert.ok(val >= 0 && val <= 1);
    }
  }
});

test('searchCommandItems matches projects, notes, and pages case-insensitively', () => {
  const all = searchCommandItems('', projects, fieldNotes);
  assert.equal(all.length, 4 + projects.length + fieldNotes.length);

  const khmerResults = searchCommandItems('khmer', projects, fieldNotes);
  assert.ok(khmerResults.some((item) => item.id === 'project-khmer-asr'));
  assert.ok(khmerResults.some((item) => item.id === 'project-khmer-tts'));
  assert.ok(khmerResults.some((item) => item.id === 'note-designing-efficient-khmer-ocr-architectures'));
});

test('RESEARCH_PROCESS_STAGES defines 5 ordered loop stages plus INSIGHT and computePolarPoint places top node accurately', () => {
  const loopStages = RESEARCH_PROCESS_STAGES.filter((s) => s.id !== 'insight');
  assert.deepEqual(
    loopStages.map((s) => s.label),
    ['QUESTION', 'MODEL', 'BUILD', 'TEST', 'REFINE'],
  );
  const insight = RESEARCH_PROCESS_STAGES.find((s) => s.id === 'insight');
  assert.equal(insight?.label, 'INSIGHT');

  const top = computePolarPoint(230, 176, 104, -90);
  assert.equal(top.x, 230);
  assert.equal(top.y, 72);
});

test('vendored picomatch mitigates repeated extglob ReDoS bypasses while preserving standard globs', () => {
  const require = createRequire(import.meta.url);
  const picomatch = require('picomatch') as (glob: string) => (input: string) => boolean;

  const inputs = [
    'a'.repeat(36) + '/b',
    'a'.repeat(36) + 'b',
    '[a'.repeat(32) + '/',
    '['.repeat(32) + '/',
  ];
  const adversarialPatterns = [
    '+(*)',
    '*(*)',
    '+(*a)',
    '*(*a)',
    '+(a*)',
    '+([a*)',
    '*([a*)',
    '+([[a]*)',
    '+(a|[*a)',
    '+(!(b))',
    '+(+(a))',
    '+(a+)',
    '+(?(a))',
    '+(a|?(b))',
    '+(a?(b))',
    '+()',
    '+(a|)',
  ];

  for (const pattern of adversarialPatterns) {
    const start = performance.now();
    const isMatch = picomatch(pattern);
    for (const input of inputs) {
      assert.equal(isMatch(input), false);
    }
    const elapsedMs = performance.now() - start;
    assert.ok(elapsedMs < 50, `Expected ${pattern} to finish in <50ms, took ${elapsedMs}ms`);
  }

  const tsxMatch = picomatch('src/**/*.tsx');
  assert.equal(tsxMatch('src/pages/HomePage.tsx'), true);
  assert.equal(tsxMatch('src/lib/portfolioLogic.ts'), false);

  const extglobMatch = picomatch('+(foo|bar)');
  assert.equal(extglobMatch('foobar'), true);
  assert.equal(extglobMatch('baz'), false);

  const starSeqMatch = picomatch('+(*(a)|*(b))');
  assert.equal(starSeqMatch('abba'), true);
  assert.equal(starSeqMatch('abc'), false);

  const escapedStarMatch = picomatch('+(a\\*)');
  assert.equal(escapedStarMatch('a*a*'), true);
  assert.equal(escapedStarMatch('aa'), false);

  const bracketStarMatch = picomatch('+(a[*])');
  assert.equal(bracketStarMatch('a*a*'), true);
  assert.equal(bracketStarMatch('aa'), false);

  assert.equal(picomatch('+("[a*")')('[a*[a*'), true);
  assert.equal(picomatch('+(a?.ts)')('aa.tsab.ts'), true);
  assert.equal(picomatch('+(b|?.ts)')('ba.ts'), true);
});



test('expanded archive has unique identities, complete graph coverage and valid note links', () => {
  assert.equal(projects.length, new Set(projects.map((p) => p.slug)).size);
  assert.equal(projects.length, new Set(projects.map((p) => p.index)).size);
  assert.deepEqual(projects.flatMap((p) => p.featuredRank ? [p.featuredRank] : []).sort(), [1, 2, 3]);
  assert.equal(fieldNotes.length, 27);
  assert.equal(fieldNotes.length, new Set(fieldNotes.map((n) => n.slug)).size);
  assert.equal(fieldNotes.length, new Set(fieldNotes.map((n) => n.index)).size);
  for (const project of projects) for (const domain of project.domains) assert.ok(researchEdges.some((edge) => edge.toProjectSlug === project.slug && edge.from === domain));
  for (const note of fieldNotes) for (const slug of note.relatedProjectSlugs) assert.ok(projects.some((p) => p.slug === slug), `${note.slug}: ${slug}`);
  assert.deepEqual(fieldNotes.map((note) => note.index), Array.from({ length: 27 }, (_, i) => `N-${String(i + 1).padStart(2, '0')}`));
});


test('keyboard command navigation scrolls the active row into its own viewport', () => {
  assert.equal(getCommandScrollTop(0, 300, 240, 290), 0);
  assert.equal(getCommandScrollTop(0, 300, 290, 350), 50);
  assert.equal(getCommandScrollTop(200, 300, 150, 210), 150);
  assert.equal(getCommandScrollTop(900, 300, 0, 50), 0);
  assert.equal(getCommandScrollTop(0, 300, 1450, 1510), 1210);
  assert.equal(getCommandScrollTop(200, 100, 230, 450), 230);
});


test('field notes are substantial articles with stable, unique section anchors and references', () => {
  for (const note of fieldNotes) {
    const toc = extractTableOfContents(note.blocks);
    assert.ok(toc.length >= 4, note.slug);
    assert.equal(new Set(toc.map((entry) => entry.id)).size, toc.length, note.slug);
    assert.ok(estimateReadingMinutes(note.blocks) >= 3, note.slug);
    assert.ok(note.footnotes.length >= 1, note.slug);
    for (const block of note.blocks) if (block.type === 'table') {
      assert.ok(block.rows.every((row) => row.length === block.headers.length), note.slug);
    }
  }
});


test('research figures have complete coverage, unique numbers and valid zero-based data ranges', () => {
  for (const note of fieldNotes) {
    const figures = note.blocks.filter((block) => block.type === 'diagram' || block.type === 'chart' || block.type === 'flow');
    assert.ok(figures.length >= 2, note.slug);
    assert.equal(new Set(figures.map((figure) => figure.figureNumber)).size, figures.length, note.slug);
    for (const figure of figures) {
      assert.ok(figure.caption.trim(), note.slug);
      if (figure.type === 'chart') {
        assert.ok(figure.panels.length > 0, note.slug);
        assert.equal(new Set(figure.panels.map((panel) => panel.title)).size, figure.panels.length, note.slug);
        for (const panel of figure.panels) {
          assert.ok(Number.isFinite(panel.max) && panel.max > 0, note.slug);
          assert.ok(Number.isInteger(panel.precision) && panel.precision >= 0 && panel.precision <= 6, note.slug);
          assert.ok(panel.unit.trim() && panel.rows.length > 0, note.slug);
          assert.equal(new Set(panel.rows.map((row) => row.label)).size, panel.rows.length, note.slug);
          for (const row of panel.rows) {
            assert.ok(Number.isFinite(row.value) && row.value >= 0 && row.value <= panel.max, row.label);
            if (row.interval) assert.ok(row.interval[0] >= 0 && row.interval[0] <= row.value && row.interval[1] >= row.value && row.interval[1] <= panel.max, row.label);
          }
          if (panel.reference) assert.ok(Number.isFinite(panel.reference.value) && panel.reference.value >= 0 && panel.reference.value <= panel.max, note.slug);
        }
      } else if (figure.type === 'flow') {
        assert.ok(figure.steps.length >= 2 && figure.steps.length <= 4, note.slug);
        assert.equal(new Set(figure.steps.map((step) => step.label)).size, figure.steps.length, note.slug);
        assert.ok(figure.steps.every((step) => step.label.trim() && step.detail.trim()), note.slug);
      }
    }
  }
});


test('public-facing project and article content explains purpose, evidence and terminology', () => {
  for (const project of projects) {
    assert.ok(project.tagline.trim(), project.slug);
    assert.equal(project.highlights.length, 3, project.slug);
    assert.ok(project.highlights.every((item) => item.value.trim() && item.label.trim() && item.detail.trim()), project.slug);
    assert.ok(projectFlows[project.diagramType].length >= 3, project.slug);
    for (const reference of project.caseStudy.references) {
      if (reference.url?.startsWith('/notes/')) assert.ok(fieldNotes.some((note) => reference.url === `/notes/${note.slug}`), project.slug);
      if (reference.url?.startsWith('/work/')) assert.ok(projects.some((item) => reference.url === `/work/${item.slug}`), project.slug);
    }
  }
  for (const note of fieldNotes) {
    assert.equal(note.keyTakeaways?.length, 3, note.slug);
    assert.ok(note.terms && note.terms.length >= 3, note.slug);
    assert.equal(new Set(note.terms?.map((term) => term.term)).size, note.terms?.length, note.slug);
    assert.ok(note.terms?.every((term) => term.term.trim() && term.definition.trim()), note.slug);
    const figures = note.blocks.filter((block) => block.type === 'diagram' || block.type === 'chart' || block.type === 'flow');
    assert.deepEqual(figures.map((figure) => figure.figureNumber), figures.map((_, i) => `FIG. ${note.index.replace('-', '')}.${i + 1}`), note.slug);
    for (const block of note.blocks) if (block.type === 'math') assert.ok(block.formula.trim() && block.caption?.trim(), note.slug);
    for (const reference of note.footnotes) if (reference.url) assert.ok(reference.url.startsWith('https://'), note.slug);
  }
});


test('every research equation renders semantic MathML rather than unformatted text', () => {
  let count = 0;
  for (const note of fieldNotes) for (const block of note.blocks) {
    if (block.type !== 'math') continue;
    count += 1;
    const html = renderToStaticMarkup(createElement(MathFormula, {
      expression: block.expression,
      formula: block.formula,
    }));
    assert.match(html, /<math[^>]*display="block"/, note.slug);
    assert.match(html, /<semantics>/, note.slug);
    assert.match(html, /<annotation encoding="text\/plain">/, note.slug);
    assert.match(html, /<(?:mrow|mtable)>/, note.slug);
    assert.doesNotMatch(html, /\[object Object\]/, note.slug);
    if (/\/|floor/.test(block.formula)) assert.match(html, /<mfrac>/, note.slug);
    if (/Σ/.test(block.formula)) assert.match(html, /<m(?:under|underover)>/, note.slug);
    if (/²|ᵀ/.test(block.formula)) assert.match(html, /<msup>/, note.slug);
  }
  assert.equal(count, 20);
});


test('memory figure renders mathematical labels inside the figure itself', () => {
  const html = renderToStaticMarkup(createElement(NoteInlineDiagram, {
    kind: 'memory-recurrence',
    figureNumber: 'FIG. N03.1',
    caption: 'Conceptual feedback loop',
  }));
  assert.match(html, /<figure[\s>]/);
  assert.equal((html.match(/<math\b/g) ?? []).length, 4);
  assert.match(html, /<msub><mi>x<\/mi><mi>t<\/mi><\/msub>/);
  assert.match(html, /<mover[^>]*><mi>x<\/mi><mo>\^<\/mo><\/mover>/);
  assert.match(html, /<msub><mi>h<\/mi><mrow><mi>t<\/mi><mo>−<\/mo><mn>1<\/mn><\/mrow><\/msub>/);
  const visualMarkup = html.replace(/<annotation\b[^>]*>[\s\S]*?<\/annotation>/g, '');
  assert.doesNotMatch(visualMarkup, /(?:x|h|e)_t|h_\{/);
  assert.doesNotMatch(visualMarkup, /<svg\b/);
});

test('inline formulas use inline MathML, and PMM SVG labels use real subscripts', () => {
  const inline = renderToStaticMarkup(createElement(InlineMath, {
    expression: ['msub', ['mi', 'g'], ['mi', 't']],
    formula: 'g_t',
  }));
  assert.match(inline, /<math[^>]*display="inline"/);
  const artwork = renderToStaticMarkup(createElement(ProjectArtwork, { type: 'pmm' }));
  assert.equal((artwork.match(/baseline-shift="sub"/g) ?? []).length, 8);
  assert.doesNotMatch(artwork, /S_\d|c_\d/);
});
