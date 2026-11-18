import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  researchDisciplines,
  researchDomains,
  researchEdges,
} from '../data/researchGraph';
import { projects } from '../data/projects';
import {
  computeLandscapeSelectionState,
  getConnectedDisciplinesForProject,
  getConnectedDomainsForProject,
  getConnectedProjectsForDomain,
  getDomainsForDiscipline,
  getProjectsForDiscipline,
  LandscapeSelection,
} from '../lib/portfolioLogic';
import { DisciplineId, ResearchDomainId } from '../types/portfolio';

const SVG_WIDTH = 800;
const SVG_HEIGHT = 550;

const DOMAIN_POSITIONS: Record<ResearchDomainId, { x: number; y: number }> = {
  ocr: { x: 24, y: 92 },
  'speech-recognition': { x: 24, y: 158 },
  'speech-synthesis': { x: 24, y: 224 },
  'predictive-memory': { x: 24, y: 290 },
  'agent-systems': { x: 24, y: 356 },
  'developer-tooling': { x: 24, y: 422 },
  'systems-engineering': { x: 24, y: 488 },
};
const DOMAIN_BOX_W = 180;
const DOMAIN_BOX_H = 36;

const PROJECT_ORDER = [
  'fintech-ocr',
  'ocr-foundry',
  'khmer-asr',
  'khmer-tts',
  'pmm',
  'murmur',
  'albert',
  'kanade',
] as const;

const PROJECT_POSITIONS: Record<string, { x: number; y: number }> = {
  'fintech-ocr': { x: 322, y: 84 },
  'ocr-foundry': { x: 322, y: 142 },
  'khmer-asr': { x: 322, y: 200 },
  'khmer-tts': { x: 322, y: 258 },
  pmm: { x: 322, y: 316 },
  murmur: { x: 322, y: 374 },
  albert: { x: 322, y: 432 },
  kanade: { x: 322, y: 490 },
};
const PROJECT_BOX_W = 156;
const PROJECT_BOX_H = 36;

const DISCIPLINE_POSITIONS: Record<DisciplineId, { x: number; y: number }> = {
  'language-perception': { x: 590, y: 142 },
  'memory-learning': { x: 590, y: 290 },
  'agents-tooling': { x: 590, y: 386 },
  'systems-engineering': { x: 590, y: 482 },
};
const DISCIPLINE_BOX_W = 186;
const DISCIPLINE_BOX_H = 44;

export function ResearchGraph() {
  const [selection, setSelection] = useState<LandscapeSelection>({
    kind: 'domain',
    id: 'ocr',
  });
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'diagram' | 'list'>('diagram');

  const highlight = useMemo(
    () =>
      computeLandscapeSelectionState(
        selection,
        projects,
        researchDomains,
        researchEdges,
      ),
    [selection],
  );

  const orderedProjects = useMemo(
    () =>
      PROJECT_ORDER.map((slug) => projects.find((p) => p.slug === slug)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p),
      ),
    [],
  );

  const selectedDomainObj =
    selection.kind === 'domain'
      ? researchDomains.find((d) => d.id === selection.id) ?? researchDomains[0]
      : null;

  const selectedProjectObj =
    selection.kind === 'project'
      ? projects.find((p) => p.slug === selection.slug) ?? projects[0]
      : null;

  const selectedDisciplineObj =
    selection.kind === 'discipline'
      ? researchDisciplines.find((d) => d.id === selection.id) ?? researchDisciplines[0]
      : null;

  const domainConnectedProjects = useMemo(
    () =>
      selectedDomainObj
        ? getConnectedProjectsForDomain(selectedDomainObj.id, researchEdges, projects)
        : [],
    [selectedDomainObj],
  );

  const projectConnectedDomains = useMemo(
    () =>
      selectedProjectObj
        ? getConnectedDomainsForProject(selectedProjectObj.slug, researchEdges, researchDomains)
        : [],
    [selectedProjectObj],
  );

  const projectConnectedDisciplines = useMemo(
    () =>
      selectedProjectObj
        ? getConnectedDisciplinesForProject(selectedProjectObj, researchDisciplines)
        : [],
    [selectedProjectObj],
  );

  const disciplineDomains = useMemo(
    () =>
      selectedDisciplineObj
        ? getDomainsForDiscipline(selectedDisciplineObj.id, researchDomains)
        : [],
    [selectedDisciplineObj],
  );

  const disciplineProjects = useMemo(
    () =>
      selectedDisciplineObj
        ? getProjectsForDiscipline(selectedDisciplineObj.id, projects)
        : [],
    [selectedDisciplineObj],
  );

  const activeCategoryDisciplineId: DisciplineId | null = useMemo(() => {
    if (selection.kind === 'discipline') return selection.id;
    if (selection.kind === 'domain' && selectedDomainObj) {
      return selectedDomainObj.primaryDiscipline;
    }
    return null;
  }, [selection, selectedDomainObj]);

  const statusSummary = useMemo(() => {
    if (selectedDomainObj) {
      return `Highlighting domain ${selectedDomainObj.label} and ${domainConnectedProjects.length} connected projects`;
    }
    if (selectedProjectObj) {
      return `Highlighting project ${selectedProjectObj.title} across ${projectConnectedDomains.length} research domains`;
    }
    if (selectedDisciplineObj) {
      return `Highlighting discipline ${selectedDisciplineObj.label} across ${disciplineProjects.length} systems`;
    }
    return 'Interactive research landscape diagram';
  }, [
    selectedDomainObj,
    selectedProjectObj,
    selectedDisciplineObj,
    domainConnectedProjects.length,
    projectConnectedDomains.length,
    disciplineProjects.length,
  ]);

  return (
    <div className="mt-8">
      {/* Responsive Hierarchy Controls + Mode Switcher */}
      <div className="border-b border-[#DCDDD5] pb-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Primary Disciplines Row */}
          <div className="min-w-0">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#737775] mb-2">
              Primary Categories
            </span>
            <div
              className="flex flex-nowrap overflow-x-auto pb-1 gap-2 md:flex-wrap md:overflow-visible md:pb-0"
              role="group"
              aria-label="Primary research categories"
            >
              {researchDisciplines.map((disc) => {
                const isSelected =
                  selection.kind === 'discipline' && selection.id === disc.id;
                const isRelated =
                  activeCategoryDisciplineId === disc.id ||
                  highlight.activeDisciplineIds.has(disc.id);

                return (
                  <button
                    key={disc.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelection({ kind: 'discipline', id: disc.id })}
                    className={`px-3 py-1.5 font-mono text-xs border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                      isSelected
                        ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                        : isRelated
                          ? 'border-[#17191B] bg-[#EFEFE8] text-[#17191B]'
                          : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#737775] hover:border-[#17191B] hover:text-[#17191B]'
                    }`}
                  >
                    {disc.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Diagram / Index List Toggle */}
          <div
            className="flex items-center gap-1 self-start md:self-end border border-[#DCDDD5] p-0.5 shrink-0"
            role="group"
            aria-label="Visualization mode"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'diagram'}
              onClick={() => setViewMode('diagram')}
              className={`px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                viewMode === 'diagram'
                  ? 'bg-[#17191B] text-[#F7F7F2]'
                  : 'text-[#737775] hover:text-[#17191B]'
              }`}
            >
              Diagram
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'list'}
              onClick={() => setViewMode('list')}
              className={`px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                viewMode === 'list'
                  ? 'bg-[#17191B] text-[#F7F7F2]'
                  : 'text-[#737775] hover:text-[#17191B]'
              }`}
            >
              Index List
            </button>
          </div>
        </div>

        {/* Specific Domains Horizontally Scrollable Compact Selector */}
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#737775] mb-2">
            Specific Research Domains
          </span>
          <div
            className="flex flex-nowrap overflow-x-auto pb-1 gap-2 md:flex-wrap md:overflow-visible md:pb-0"
            role="tablist"
            aria-label="Specific research domains"
          >
            {researchDomains.map((domain) => {
              const isSelected =
                selection.kind === 'domain' && selection.id === domain.id;
              const isHighlighted = highlight.activeDomainIds.has(domain.id);
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelection({ kind: 'domain', id: domain.id })}
                  className={`px-3 py-1.5 font-mono text-xs border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                    isSelected
                      ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                      : isHighlighted
                        ? 'border-[#485BFF]/60 bg-[#EFEFE8]/70 text-[#17191B]'
                        : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#737775] hover:border-[#17191B] hover:text-[#17191B]'
                  }`}
                >
                  {domain.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area: Synchronized Diagram or Index List + Content-Driven Detail Panel */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          {viewMode === 'list' ? (
            <div className="border border-[#DCDDD5] bg-[#F7F7F2]">
              <div className="flex items-center justify-between border-b border-[#DCDDD5] bg-[#EFEFE8]/70 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#737775]">
                <span>Synchronized Landscape Index</span>
                <span>4 Disciplines · {researchDomains.length} Domains · {projects.length} Systems</span>
              </div>

              <div className="divide-y divide-[#DCDDD5]">
                {researchDisciplines.map((disc) => {
                  const domainsInDisc = getDomainsForDiscipline(disc.id, researchDomains);
                  const isDiscHighlighted = highlight.activeDisciplineIds.has(disc.id);

                  return (
                    <div
                      key={disc.id}
                      className={`p-4 sm:p-5 transition-opacity duration-200 ${
                        isDiscHighlighted ? 'opacity-100' : 'opacity-45'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#DCDDD5]/70">
                        <button
                          type="button"
                          onClick={() => setSelection({ kind: 'discipline', id: disc.id })}
                          className={`font-mono text-xs uppercase tracking-[0.08em] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                            selection.kind === 'discipline' && selection.id === disc.id
                              ? 'text-[#485BFF] font-medium underline underline-offset-4'
                              : 'text-[#17191B] hover:text-[#485BFF]'
                          }`}
                        >
                          {disc.label}
                        </button>
                        <span className="font-mono text-[11px] text-[#737775]">
                          {domainsInDisc.length} {domainsInDisc.length === 1 ? 'domain' : 'domains'}
                        </span>
                      </div>

                      <div className="mt-3 divide-y divide-[#DCDDD5]/60">
                        {domainsInDisc.map((domain) => {
                          const linkedProjects = getConnectedProjectsForDomain(
                            domain.id,
                            researchEdges,
                            projects,
                          );
                          const isDomainSelected =
                            selection.kind === 'domain' && selection.id === domain.id;
                          const isDomainActive = highlight.activeDomainIds.has(domain.id);

                          return (
                            <div
                              key={domain.id}
                              className={`py-3 first:pt-1 last:pb-0 grid grid-cols-1 gap-3 md:grid-cols-12 transition-opacity duration-200 ${
                                isDomainActive ? 'opacity-100' : 'opacity-45'
                              }`}
                            >
                              <div className="md:col-span-5">
                                <button
                                  type="button"
                                  onClick={() => setSelection({ kind: 'domain', id: domain.id })}
                                  className={`text-left font-sans text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                                    isDomainSelected
                                      ? 'text-[#485BFF]'
                                      : 'text-[#17191B] hover:text-[#485BFF]'
                                  }`}
                                >
                                  {domain.label}
                                </button>
                                <p className="mt-1 text-xs leading-relaxed text-[#737775]">
                                  {domain.description}
                                </p>
                              </div>

                              <div className="md:col-span-7 space-y-2">
                                {linkedProjects.map(({ project, relation }) => {
                                  const isProjSelected =
                                    selection.kind === 'project' &&
                                    selection.slug === project.slug;
                                  const isProjActive =
                                    highlight.activeProjectSlugs.has(project.slug);

                                  return (
                                    <div
                                      key={`${domain.id}-${project.slug}`}
                                      className={`flex flex-wrap items-center justify-between gap-2 border px-3 py-2 transition-colors ${
                                        isProjSelected
                                          ? 'border-[#485BFF] bg-[#485BFF]/6'
                                          : isProjActive
                                            ? 'border-[#DCDDD5] bg-[#EFEFE8]/50'
                                            : 'border-[#DCDDD5]/70 bg-[#F7F7F2]'
                                      }`}
                                    >
                                      <div className="min-w-0">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setSelection({ kind: 'project', slug: project.slug })
                                          }
                                          className={`font-sans text-sm font-medium cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                                            isProjSelected
                                              ? 'text-[#485BFF]'
                                              : 'text-[#17191B] hover:text-[#485BFF]'
                                          }`}
                                        >
                                          {project.index} · {project.title}
                                        </button>
                                        <span className="block text-[11px] text-[#737775]">
                                          {relation}
                                        </span>
                                      </div>

                                      <div className="flex items-center gap-3 shrink-0">
                                        {project.repositoryUrl && (
                                          <a
                                            href={project.repositoryUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="font-mono text-[11px] text-[#737775] hover:text-[#17191B]"
                                          >
                                            GitHub
                                          </a>
                                        )}
                                        <Link
                                          to={`/work/${project.slug}`}
                                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#485BFF] hover:underline"
                                        >
                                          <span>Case study</span>
                                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                                        </Link>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              {/* Desktop & Tablet 3-Column SVG Diagram */}
              <div className="hidden md:block border border-[#DCDDD5] bg-[#F7F7F2] diagram-grid-bg p-4 sm:p-5">
                <svg
                  viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label={statusSummary}
                >
                  {/* Subtle vertical architectural guide lines */}
                  <g pointerEvents="none">
                    <line x1="204" y1="48" x2="204" y2="528" stroke="#DCDDD5" strokeWidth="0.75" />
                    <line x1="322" y1="48" x2="322" y2="528" stroke="#DCDDD5" strokeWidth="0.75" />
                    <line x1="478" y1="48" x2="478" y2="528" stroke="#DCDDD5" strokeWidth="0.75" />
                    <line x1="590" y1="48" x2="590" y2="528" stroke="#DCDDD5" strokeWidth="0.75" />
                    <line x1="24" y1="44" x2="776" y2="44" stroke="#DCDDD5" strokeWidth="1" />

                    {/* Column headers */}
                    <text
                      x="24"
                      y="30"
                      fill="#737775"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="0.08em"
                    >
                      01 / RESEARCH DOMAINS
                    </text>
                    <text
                      x="322"
                      y="30"
                      fill="#737775"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="0.08em"
                    >
                      02 / IMPLEMENTATIONS
                    </text>
                    <text
                      x="590"
                      y="30"
                      fill="#737775"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="0.08em"
                    >
                      03 / DISCIPLINES
                    </text>
                  </g>

                  {/* Left Corridor Curves: Domain -> Project (Never cross boxes) */}
                  <g pointerEvents="none">
                    {researchEdges.map((edge) => {
                      const dPos = DOMAIN_POSITIONS[edge.from];
                      const pPos = PROJECT_POSITIONS[edge.toProjectSlug];
                      if (!dPos || !pPos) return null;

                      const x1 = dPos.x + DOMAIN_BOX_W;
                      const y1 = dPos.y;
                      const x2 = pPos.x;
                      const y2 = pPos.y;
                      const cx1 = x1 + (x2 - x1) * 0.48;
                      const cx2 = x2 - (x2 - x1) * 0.48;

                      const edgeKey = `${edge.from}->${edge.toProjectSlug}`;
                      const isActive =
                        highlight.activeDomainProjectEdgeKeys.has(edgeKey) ||
                        hoveredKey === `domain:${edge.from}` ||
                        hoveredKey === `project:${edge.toProjectSlug}`;

                      return (
                        <path
                          key={`dp-${edgeKey}`}
                          d={`M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`}
                          fill="none"
                          stroke={isActive ? '#485BFF' : '#17191B'}
                          strokeOpacity={isActive ? 0.92 : 0.14}
                          strokeWidth={isActive ? 1.75 : 1}
                          strokeDasharray={isActive ? 'none' : '3 4'}
                          style={{ transition: 'stroke-opacity 180ms ease, stroke 180ms ease' }}
                        />
                      );
                    })}
                  </g>

                  {/* Right Corridor Curves: Project -> Discipline (Never cross boxes) */}
                  <g pointerEvents="none">
                    {orderedProjects.flatMap((project) =>
                      project.disciplines.map((discId) => {
                        const pPos = PROJECT_POSITIONS[project.slug];
                        const discPos = DISCIPLINE_POSITIONS[discId];
                        if (!pPos || !discPos) return null;

                        const x1 = pPos.x + PROJECT_BOX_W;
                        const y1 = pPos.y;
                        const x2 = discPos.x;
                        const y2 = discPos.y;
                        const cx1 = x1 + (x2 - x1) * 0.48;
                        const cx2 = x2 - (x2 - x1) * 0.48;

                        const edgeKey = `${project.slug}->${discId}`;
                        const isActive =
                          highlight.activeProjectDisciplineEdgeKeys.has(edgeKey) ||
                          hoveredKey === `project:${project.slug}` ||
                          hoveredKey === `discipline:${discId}`;

                        return (
                          <path
                            key={`pd-${edgeKey}`}
                            d={`M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`}
                            fill="none"
                            stroke={isActive ? '#485BFF' : '#17191B'}
                            strokeOpacity={isActive ? 0.85 : 0.12}
                            strokeWidth={isActive ? 1.6 : 1}
                            strokeDasharray={isActive ? 'none' : '3 4'}
                            style={{ transition: 'stroke-opacity 180ms ease, stroke 180ms ease' }}
                          />
                        );
                      }),
                    )}
                  </g>

                  {/* Column 1 Nodes: Specific Research Domains */}
                  {researchDomains.map((domain) => {
                    const pos = DOMAIN_POSITIONS[domain.id];
                    const isPrimary =
                      selection.kind === 'domain' && selection.id === domain.id;
                    const isActive = highlight.activeDomainIds.has(domain.id);
                    const isFocused = focusedKey === `domain:${domain.id}`;

                    return (
                      <g
                        key={domain.id}
                        transform={`translate(${pos.x}, ${pos.y - DOMAIN_BOX_H / 2})`}
                        className="cursor-pointer outline-none"
                        role="button"
                        tabIndex={0}
                        aria-pressed={isPrimary}
                        aria-label={`Select domain ${domain.label}`}
                        pointerEvents="all"
                        style={{
                          opacity: isActive ? 1 : 0.35,
                          transition: 'opacity 180ms ease',
                        }}
                        onMouseEnter={() => setHoveredKey(`domain:${domain.id}`)}
                        onMouseLeave={() => setHoveredKey(null)}
                        onFocus={() => setFocusedKey(`domain:${domain.id}`)}
                        onBlur={() => setFocusedKey(null)}
                        onClick={() => setSelection({ kind: 'domain', id: domain.id })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelection({ kind: 'domain', id: domain.id });
                          }
                        }}
                      >
                        {isFocused && (
                          <rect
                            x="-3"
                            y="-3"
                            width={DOMAIN_BOX_W + 6}
                            height={DOMAIN_BOX_H + 6}
                            fill="none"
                            stroke="#485BFF"
                            strokeWidth="1.5"
                            pointerEvents="none"
                          />
                        )}
                        <rect
                          x="0"
                          y="0"
                          width={DOMAIN_BOX_W}
                          height={DOMAIN_BOX_H}
                          fill={isPrimary ? '#485BFF' : '#F7F7F2'}
                          stroke={isActive ? '#485BFF' : '#17191B'}
                          strokeWidth={isPrimary || isActive ? 1.4 : 1}
                        />
                        <circle
                          cx={DOMAIN_BOX_W}
                          cy={DOMAIN_BOX_H / 2}
                          r="3.2"
                          fill={isActive ? '#485BFF' : '#F7F7F2'}
                          stroke={isActive ? '#485BFF' : '#17191B'}
                          strokeWidth="1.2"
                          pointerEvents="none"
                        />
                        <text
                          x="12"
                          y="22"
                          fill={isPrimary ? '#F7F7F2' : '#17191B'}
                          fontSize="11"
                          fontFamily="IBM Plex Mono, monospace"
                          fontWeight={isPrimary ? '500' : '400'}
                          pointerEvents="none"
                        >
                          {domain.shortLabel}
                        </text>
                      </g>
                    );
                  })}

                  {/* Column 2 Nodes: Project Implementations */}
                  {orderedProjects.map((project) => {
                    const pos = PROJECT_POSITIONS[project.slug];
                    if (!pos) return null;
                    const isPrimary =
                      selection.kind === 'project' && selection.slug === project.slug;
                    const isActive = highlight.activeProjectSlugs.has(project.slug);
                    const isFocused = focusedKey === `project:${project.slug}`;

                    return (
                      <g
                        key={project.slug}
                        transform={`translate(${pos.x}, ${pos.y - PROJECT_BOX_H / 2})`}
                        className="cursor-pointer outline-none"
                        role="button"
                        tabIndex={0}
                        aria-pressed={isPrimary}
                        aria-label={`Select project ${project.title}`}
                        pointerEvents="all"
                        style={{
                          opacity: isActive ? 1 : 0.35,
                          transition: 'opacity 180ms ease',
                        }}
                        onMouseEnter={() => setHoveredKey(`project:${project.slug}`)}
                        onMouseLeave={() => setHoveredKey(null)}
                        onFocus={() => setFocusedKey(`project:${project.slug}`)}
                        onBlur={() => setFocusedKey(null)}
                        onClick={() => setSelection({ kind: 'project', slug: project.slug })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelection({ kind: 'project', slug: project.slug });
                          }
                        }}
                      >
                        {isFocused && (
                          <rect
                            x="-3"
                            y="-3"
                            width={PROJECT_BOX_W + 6}
                            height={PROJECT_BOX_H + 6}
                            fill="none"
                            stroke="#485BFF"
                            strokeWidth="1.5"
                            pointerEvents="none"
                          />
                        )}
                        <rect
                          x="0"
                          y="0"
                          width={PROJECT_BOX_W}
                          height={PROJECT_BOX_H}
                          fill={isPrimary ? '#485BFF' : isActive ? '#17191B' : '#F7F7F2'}
                          stroke={isActive ? '#485BFF' : '#17191B'}
                          strokeWidth={isActive ? 1.4 : 1}
                        />
                        <circle
                          cx="0"
                          cy={PROJECT_BOX_H / 2}
                          r="3"
                          fill={isActive ? '#485BFF' : '#F7F7F2'}
                          stroke={isActive ? '#485BFF' : '#17191B'}
                          strokeWidth="1.1"
                          pointerEvents="none"
                        />
                        <circle
                          cx={PROJECT_BOX_W}
                          cy={PROJECT_BOX_H / 2}
                          r="3"
                          fill={isActive ? '#485BFF' : '#F7F7F2'}
                          stroke={isActive ? '#485BFF' : '#17191B'}
                          strokeWidth="1.1"
                          pointerEvents="none"
                        />
                        <text
                          x="12"
                          y="22"
                          fill={isActive ? '#F7F7F2' : '#737775'}
                          fontSize="9.5"
                          fontFamily="IBM Plex Mono, monospace"
                          pointerEvents="none"
                        >
                          {project.index}
                        </text>
                        <text
                          x="34"
                          y="22"
                          fill={isActive ? '#F7F7F2' : '#17191B'}
                          fontSize="12"
                          fontFamily="Instrument Sans, sans-serif"
                          fontWeight="600"
                          pointerEvents="none"
                        >
                          {project.title}
                        </text>
                      </g>
                    );
                  })}

                  {/* Column 3 Nodes: Primary Disciplines */}
                  {researchDisciplines.map((disc) => {
                    const pos = DISCIPLINE_POSITIONS[disc.id];
                    const isPrimary =
                      selection.kind === 'discipline' && selection.id === disc.id;
                    const isActive = highlight.activeDisciplineIds.has(disc.id);
                    const isFocused = focusedKey === `discipline:${disc.id}`;
                    const count = getProjectsForDiscipline(disc.id, projects).length;

                    return (
                      <g
                        key={disc.id}
                        transform={`translate(${pos.x}, ${pos.y - DISCIPLINE_BOX_H / 2})`}
                        className="cursor-pointer outline-none"
                        role="button"
                        tabIndex={0}
                        aria-pressed={isPrimary}
                        aria-label={`Select discipline ${disc.label}`}
                        pointerEvents="all"
                        style={{
                          opacity: isActive ? 1 : 0.35,
                          transition: 'opacity 180ms ease',
                        }}
                        onMouseEnter={() => setHoveredKey(`discipline:${disc.id}`)}
                        onMouseLeave={() => setHoveredKey(null)}
                        onFocus={() => setFocusedKey(`discipline:${disc.id}`)}
                        onBlur={() => setFocusedKey(null)}
                        onClick={() => setSelection({ kind: 'discipline', id: disc.id })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelection({ kind: 'discipline', id: disc.id });
                          }
                        }}
                      >
                        {isFocused && (
                          <rect
                            x="-3"
                            y="-3"
                            width={DISCIPLINE_BOX_W + 6}
                            height={DISCIPLINE_BOX_H + 6}
                            fill="none"
                            stroke="#485BFF"
                            strokeWidth="1.5"
                            pointerEvents="none"
                          />
                        )}
                        <rect
                          x="0"
                          y="0"
                          width={DISCIPLINE_BOX_W}
                          height={DISCIPLINE_BOX_H}
                          fill={isPrimary ? '#485BFF' : '#F7F7F2'}
                          stroke={isActive ? '#485BFF' : '#17191B'}
                          strokeWidth={isActive ? 1.4 : 1}
                        />
                        <circle
                          cx="0"
                          cy={DISCIPLINE_BOX_H / 2}
                          r="3.2"
                          fill={isActive ? '#485BFF' : '#F7F7F2'}
                          stroke={isActive ? '#485BFF' : '#17191B'}
                          strokeWidth="1.2"
                          pointerEvents="none"
                        />
                        <text
                          x="14"
                          y="20"
                          fill={isPrimary ? '#F7F7F2' : '#17191B'}
                          fontSize="11.5"
                          fontFamily="Instrument Sans, sans-serif"
                          fontWeight="600"
                          pointerEvents="none"
                        >
                          {disc.label}
                        </text>
                        <text
                          x="14"
                          y="34"
                          fill={isPrimary ? '#F7F7F2' : '#737775'}
                          fillOpacity={isPrimary ? 0.85 : 1}
                          fontSize="9"
                          fontFamily="IBM Plex Mono, monospace"
                          pointerEvents="none"
                        >
                          {count} {count === 1 ? 'SYSTEM' : 'SYSTEMS'}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Mobile Accessible Interactive Node Map (Zero horizontal overlap or label clipping) */}
              <div className="md:hidden border border-[#DCDDD5] bg-[#F7F7F2] p-4 space-y-5">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#737775] mb-2">
                    01 / Research Domains
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {researchDomains.map((domain) => {
                      const isPrimary =
                        selection.kind === 'domain' && selection.id === domain.id;
                      const isActive = highlight.activeDomainIds.has(domain.id);
                      return (
                        <button
                          key={domain.id}
                          type="button"
                          onClick={() => setSelection({ kind: 'domain', id: domain.id })}
                          className={`border px-2.5 py-2 text-left font-mono text-[11px] leading-snug transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                            isPrimary
                              ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                              : isActive
                                ? 'border-[#485BFF] bg-[#EFEFE8]/60 text-[#17191B]'
                                : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#737775] opacity-45'
                          }`}
                        >
                          {domain.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#737775] mb-2">
                    02 / Project Implementations
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {orderedProjects.map((project) => {
                      const isPrimary =
                        selection.kind === 'project' && selection.slug === project.slug;
                      const isActive = highlight.activeProjectSlugs.has(project.slug);
                      return (
                        <button
                          key={project.slug}
                          type="button"
                          onClick={() =>
                            setSelection({ kind: 'project', slug: project.slug })
                          }
                          className={`border px-3 py-2 text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF] ${
                            isPrimary
                              ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                              : isActive
                                ? 'border-[#17191B] bg-[#17191B] text-[#F7F7F2]'
                                : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#737775] opacity-45'
                          }`}
                        >
                          <span className="block font-mono text-[10px] opacity-80">
                            {project.index}
                          </span>
                          <span className="block font-sans text-xs font-semibold truncate">
                            {project.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Content-Driven Right Inspector Panel */}
        <aside
          aria-live="polite"
          className="lg:col-span-4 border border-[#DCDDD5] bg-[#F7F7F2] p-5 sm:p-6"
        >
          {selectedDomainObj && (
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#DCDDD5] pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#485BFF]">
                  Selected Domain
                </span>
                <span className="font-mono text-[11px] text-[#737775] tabular-nums">
                  {domainConnectedProjects.length}{' '}
                  {domainConnectedProjects.length === 1 ? 'system' : 'systems'}
                </span>
              </div>

              <h3 className="mt-4 font-sans text-2xl font-semibold tracking-[-0.02em] text-[#17191B]">
                {selectedDomainObj.label}
              </h3>

              <p className="mt-2.5 text-sm leading-[1.6] text-[#737775]">
                {selectedDomainObj.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DCDDD5] pt-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#737775]">
                  Discipline:
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelection({
                      kind: 'discipline',
                      id: selectedDomainObj.primaryDiscipline,
                    })
                  }
                  className="font-mono text-xs text-[#485BFF] hover:underline cursor-pointer"
                >
                  {
                    researchDisciplines.find(
                      (d) => d.id === selectedDomainObj.primaryDiscipline,
                    )?.label
                  }
                </button>
              </div>

              <div className="mt-5 border-t border-[#DCDDD5] pt-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                  Connected Implementations
                </span>
                <ul className="mt-3 divide-y divide-[#DCDDD5]">
                  {domainConnectedProjects.map(({ project, relation }) => (
                    <li key={project.slug} className="py-3 first:pt-1 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setSelection({ kind: 'project', slug: project.slug })
                          }
                          className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF]"
                        >
                          <span className="font-sans text-base font-semibold text-[#17191B] group-hover:text-[#485BFF] transition-colors">
                            {project.index} · {project.title}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-[#737775]">
                            {relation}
                          </span>
                        </button>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-4">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#485BFF] hover:underline"
                        >
                          <span>Case study</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                        {project.repositoryUrl && (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-[#737775] hover:text-[#17191B]"
                          >
                            <span>{project.repositoryNote || 'GitHub'}</span>
                            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {selectedProjectObj && (
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#DCDDD5] pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#485BFF]">
                  Project {selectedProjectObj.index}
                </span>
                <span className="font-mono text-[11px] text-[#737775]">
                  {selectedProjectObj.statusLabel}
                </span>
              </div>

              <p className="mt-4 font-mono text-[11px] text-[#737775]">
                {selectedProjectObj.category}
              </p>

              <h3 className="mt-1.5 font-sans text-2xl font-semibold tracking-[-0.02em] text-[#17191B]">
                {selectedProjectObj.title}
              </h3>

              <p className="mt-2.5 text-sm leading-[1.6] text-[#17191B]">
                {selectedProjectObj.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  to={`/work/${selectedProjectObj.slug}`}
                  className="inline-flex items-center gap-1.5 border border-[#485BFF] bg-[#485BFF] px-3.5 py-2 font-mono text-xs text-[#F7F7F2] hover:bg-[#17191B] hover:border-[#17191B] transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                {selectedProjectObj.repositoryUrl && (
                  <a
                    href={selectedProjectObj.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#DCDDD5] px-3 py-2 font-mono text-xs text-[#17191B] hover:border-[#17191B] transition-colors"
                  >
                    <span>{selectedProjectObj.repositoryNote || 'GitHub'}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="mt-5 border-t border-[#DCDDD5] pt-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                  Connected Research Domains
                </span>
                <ul className="mt-2.5 space-y-2">
                  {projectConnectedDomains.map(({ domain, relation }) => (
                    <li key={domain.id}>
                      <button
                        type="button"
                        onClick={() => setSelection({ kind: 'domain', id: domain.id })}
                        className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF]"
                      >
                        <span className="font-mono text-xs font-medium text-[#485BFF] group-hover:underline">
                          {domain.label}
                        </span>
                        <span className="block text-xs text-[#737775]">{relation}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[#DCDDD5] pt-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                  Related Disciplines
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {projectConnectedDisciplines.map((disc) => (
                    <button
                      key={disc.id}
                      type="button"
                      onClick={() =>
                        setSelection({ kind: 'discipline', id: disc.id })
                      }
                      className="border border-[#DCDDD5] px-2.5 py-1 font-mono text-[11px] text-[#17191B] hover:border-[#485BFF] hover:text-[#485BFF] transition-colors cursor-pointer"
                    >
                      {disc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[#DCDDD5] pt-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                  Technical Notes
                </span>
                <ul className="mt-2 space-y-1 font-mono text-[11px] text-[#737775]">
                  {selectedProjectObj.technicalFocus.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {selectedDisciplineObj && (
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#DCDDD5] pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#485BFF]">
                  Primary Discipline
                </span>
                <span className="font-mono text-[11px] text-[#737775] tabular-nums">
                  {disciplineProjects.length}{' '}
                  {disciplineProjects.length === 1 ? 'system' : 'systems'}
                </span>
              </div>

              <h3 className="mt-4 font-sans text-2xl font-semibold tracking-[-0.02em] text-[#17191B]">
                {selectedDisciplineObj.label}
              </h3>

              <p className="mt-2.5 text-sm leading-[1.6] text-[#737775]">
                {selectedDisciplineObj.description}
              </p>

              <div className="mt-5 border-t border-[#DCDDD5] pt-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                  Research Domains
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {disciplineDomains.map((domain) => (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => setSelection({ kind: 'domain', id: domain.id })}
                      className="border border-[#DCDDD5] px-2.5 py-1 font-mono text-xs text-[#17191B] hover:border-[#485BFF] hover:text-[#485BFF] transition-colors cursor-pointer"
                    >
                      {domain.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[#DCDDD5] pt-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                  Connected Systems
                </span>
                <ul className="mt-3 divide-y divide-[#DCDDD5]">
                  {disciplineProjects.map((project) => (
                    <li key={project.slug} className="py-3 first:pt-1 last:pb-0">
                      <button
                        type="button"
                        onClick={() =>
                          setSelection({ kind: 'project', slug: project.slug })
                        }
                        className="text-left group cursor-pointer"
                      >
                        <span className="font-sans text-base font-semibold text-[#17191B] group-hover:text-[#485BFF] transition-colors">
                          {project.index} · {project.title}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-[#737775]">
                          {project.category}
                        </span>
                      </button>

                      <div className="mt-2 flex flex-wrap items-center gap-4">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#485BFF] hover:underline"
                        >
                          <span>Case study</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                        {project.repositoryUrl && (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-[#737775] hover:text-[#17191B]"
                          >
                            <span>{project.repositoryNote || 'GitHub'}</span>
                            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <p className="mt-5 border-t border-[#DCDDD5] pt-3.5 font-mono text-[11px] leading-relaxed text-[#737775]">
            Select any domain, implementation, or discipline node to inspect connections across the notebook.
          </p>
        </aside>
      </div>
    </div>
  );
}
