import {
  Discipline,
  DisciplineId,
  FieldNote,
  NoteBlock,
  Project,
  ResearchDomain,
  ResearchDomainId,
  ResearchEdge,
} from '../types/portfolio';

export function filterProjects(
  allProjects: Project[],
  domainFilter: ResearchDomainId | 'all',
): Project[] {
  if (domainFilter === 'all') {
    return allProjects;
  }
  return allProjects.filter((project) => project.domains.includes(domainFilter));
}

export function filterNotes(
  allNotes: FieldNote[],
  categoryFilter: string,
): FieldNote[] {
  if (categoryFilter === 'all') {
    return allNotes;
  }
  return allNotes.filter((note) => note.category === categoryFilter);
}

export function getUniqueNoteCategories(allNotes: FieldNote[]): string[] {
  return Array.from(new Set(allNotes.map((n) => n.category)));
}

export function getConnectedProjectsForDomain(
  domainId: ResearchDomainId,
  edges: ResearchEdge[],
  allProjects: Project[],
): { project: Project; relation: string }[] {
  const matched = edges.filter((e) => e.from === domainId);
  const results: { project: Project; relation: string }[] = [];
  for (const edge of matched) {
    const project = allProjects.find((p) => p.slug === edge.toProjectSlug);
    if (project) {
      results.push({ project, relation: edge.relation });
    }
  }
  return results;
}

export function getConnectedDomainsForProject(
  projectSlug: string,
  edges: ResearchEdge[],
  allDomains: ResearchDomain[],
): { domain: ResearchDomain; relation: string }[] {
  const matched = edges.filter((e) => e.toProjectSlug === projectSlug);
  const results: { domain: ResearchDomain; relation: string }[] = [];
  for (const edge of matched) {
    const domain = allDomains.find((d) => d.id === edge.from);
    if (domain) {
      results.push({ domain, relation: edge.relation });
    }
  }
  return results;
}

export function getProjectsForDiscipline(
  disciplineId: DisciplineId,
  allProjects: Project[],
): Project[] {
  return allProjects.filter((project) => project.disciplines.includes(disciplineId));
}

export function getDomainsForDiscipline(
  disciplineId: DisciplineId,
  allDomains: ResearchDomain[],
): ResearchDomain[] {
  return allDomains.filter((domain) => domain.primaryDiscipline === disciplineId);
}

export function getConnectedDisciplinesForProject(
  project: Project,
  allDisciplines: Discipline[],
): Discipline[] {
  return allDisciplines.filter((d) => project.disciplines.includes(d.id));
}

export type LandscapeSelection =
  | { kind: 'domain'; id: ResearchDomainId }
  | { kind: 'project'; slug: string }
  | { kind: 'discipline'; id: DisciplineId };

export interface LandscapeHighlightState {
  activeDomainIds: Set<ResearchDomainId>;
  activeProjectSlugs: Set<string>;
  activeDisciplineIds: Set<DisciplineId>;
  activeDomainProjectEdgeKeys: Set<string>;
  activeProjectDisciplineEdgeKeys: Set<string>;
}

export function computeLandscapeSelectionState(
  selection: LandscapeSelection,
  allProjects: Project[],
  allDomains: ResearchDomain[],
  edges: ResearchEdge[],
): LandscapeHighlightState {
  const activeDomainIds = new Set<ResearchDomainId>();
  const activeProjectSlugs = new Set<string>();
  const activeDisciplineIds = new Set<DisciplineId>();
  const activeDomainProjectEdgeKeys = new Set<string>();
  const activeProjectDisciplineEdgeKeys = new Set<string>();

  if (selection.kind === 'domain') {
    activeDomainIds.add(selection.id);
    const domainObj = allDomains.find((d) => d.id === selection.id);
    if (domainObj) {
      activeDisciplineIds.add(domainObj.primaryDiscipline);
    }

    for (const edge of edges) {
      if (edge.from === selection.id) {
        activeProjectSlugs.add(edge.toProjectSlug);
        activeDomainProjectEdgeKeys.add(`${edge.from}->${edge.toProjectSlug}`);
        const proj = allProjects.find((p) => p.slug === edge.toProjectSlug);
        if (proj) {
          for (const discId of proj.disciplines) {
            activeDisciplineIds.add(discId);
            activeProjectDisciplineEdgeKeys.add(`${proj.slug}->${discId}`);
          }
        }
      }
    }
  } else if (selection.kind === 'project') {
    activeProjectSlugs.add(selection.slug);
    const proj = allProjects.find((p) => p.slug === selection.slug);
    if (proj) {
      for (const edge of edges) {
        if (edge.toProjectSlug === proj.slug) {
          activeDomainIds.add(edge.from);
          activeDomainProjectEdgeKeys.add(`${edge.from}->${proj.slug}`);
        }
      }
      for (const discId of proj.disciplines) {
        activeDisciplineIds.add(discId);
        activeProjectDisciplineEdgeKeys.add(`${proj.slug}->${discId}`);
      }
    }
  } else {
    activeDisciplineIds.add(selection.id);
    for (const domain of allDomains) {
      if (domain.primaryDiscipline === selection.id) {
        activeDomainIds.add(domain.id);
      }
    }
    for (const proj of allProjects) {
      if (proj.disciplines.includes(selection.id)) {
        activeProjectSlugs.add(proj.slug);
        activeProjectDisciplineEdgeKeys.add(`${proj.slug}->${selection.id}`);
        for (const edge of edges) {
          if (edge.toProjectSlug === proj.slug && activeDomainIds.has(edge.from)) {
            activeDomainProjectEdgeKeys.add(`${edge.from}->${proj.slug}`);
          }
        }
      }
    }
  }

  return {
    activeDomainIds,
    activeProjectSlugs,
    activeDisciplineIds,
    activeDomainProjectEdgeKeys,
    activeProjectDisciplineEdgeKeys,
  };
}

export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

export function extractTableOfContents(blocks: NoteBlock[]): TocEntry[] {
  const toc: TocEntry[] = [];
  for (const block of blocks) {
    if (block.type === 'heading') {
      toc.push({ id: block.id, text: block.text, level: block.level });
    }
  }
  return toc;
}

export function estimateReadingMinutes(blocks: NoteBlock[]): number {
  let wordCount = 0;
  for (const block of blocks) {
    if (block.type === 'paragraph' || block.type === 'heading') {
      wordCount += block.text.trim().split(/\s+/).filter(Boolean).length;
    } else if (block.type === 'list') {
      for (const item of block.items) {
        wordCount += item.trim().split(/\s+/).filter(Boolean).length;
      }
    } else if (block.type === 'pullquote') {
      wordCount += block.quote.trim().split(/\s+/).filter(Boolean).length;
    } else if (block.type === 'code') {
      wordCount += Math.ceil(block.code.trim().split(/\s+/).filter(Boolean).length * 0.5);
    }
  }
  return Math.max(1, Math.ceil(wordCount / 200));
}

export interface CommandItem {
  id: string;
  label: string;
  group: 'Pages' | 'Projects' | 'Field Notes';
  meta: string;
  path: string;
}

export function searchCommandItems(
  query: string,
  allProjects: Project[],
  allNotes: FieldNote[],
): CommandItem[] {
  const staticPages: CommandItem[] = [
    { id: 'page-index', label: 'Index', group: 'Pages', meta: '/', path: '/' },
    { id: 'page-work', label: 'Selected Work & Experiments', group: 'Pages', meta: '/work', path: '/work' },
    { id: 'page-notes', label: 'Field Notes', group: 'Pages', meta: '/notes', path: '/notes' },
    { id: 'page-about', label: 'About', group: 'Pages', meta: '/about', path: '/about' },
  ];

  const projectItems: CommandItem[] = allProjects.map((p) => ({
    id: `project-${p.slug}`,
    label: p.title,
    group: 'Projects',
    meta: `${p.index} · ${p.category}`,
    path: `/work/${p.slug}`,
  }));

  const noteItems: CommandItem[] = allNotes.map((n) => ({
    id: `note-${n.slug}`,
    label: n.title,
    group: 'Field Notes',
    meta: `${n.index} · ${n.category}`,
    path: `/notes/${n.slug}`,
  }));

  const all = [...staticPages, ...projectItems, ...noteItems];
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return all;
  }

  return all.filter(
    (item) =>
      item.label.toLowerCase().includes(trimmed) ||
      item.meta.toLowerCase().includes(trimmed) ||
      item.group.toLowerCase().includes(trimmed),
  );
}

export type ResearchStageId =
  | 'question'
  | 'model'
  | 'build'
  | 'test'
  | 'refine'
  | 'insight';

export interface ResearchProcessStage {
  id: ResearchStageId;
  step: string;
  label: string;
  description: string;
  /** Angle in degrees for outer loop stages; undefined for central INSIGHT node */
  angleDeg?: number;
}

export const RESEARCH_PROCESS_STAGES: ResearchProcessStage[] = [
  {
    id: 'question',
    step: '01',
    label: 'QUESTION',
    description: 'Identify something worth understanding.',
    angleDeg: -90,
  },
  {
    id: 'model',
    step: '02',
    label: 'MODEL',
    description: 'Form an explanation or hypothesis.',
    angleDeg: -18,
  },
  {
    id: 'build',
    step: '03',
    label: 'BUILD',
    description: 'Implement a testable system.',
    angleDeg: 54,
  },
  {
    id: 'test',
    step: '04',
    label: 'TEST',
    description: 'Experiment and collect evidence.',
    angleDeg: 126,
  },
  {
    id: 'refine',
    step: '05',
    label: 'REFINE',
    description: 'Improve the model based on what was learned.',
    angleDeg: 198,
  },
  {
    id: 'insight',
    step: 'CORE',
    label: 'INSIGHT',
    description: 'Working understanding distilled from iterative building and testing.',
  },
];

export function computePolarPoint(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number,
): { x: number; y: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Number((cx + radius * Math.cos(rad)).toFixed(2)),
    y: Number((cy + radius * Math.sin(rad)).toFixed(2)),
  };
}


/** Scroll just enough to expose an active command option in its own viewport. */
export function getCommandScrollTop(scrollTop: number, viewportHeight: number, optionTop: number, optionBottom: number): number {
  if (optionBottom - optionTop > viewportHeight || optionTop < scrollTop) return Math.max(0, optionTop);
  if (optionBottom > scrollTop + viewportHeight) return Math.max(0, optionBottom - viewportHeight);
  return scrollTop;
}
