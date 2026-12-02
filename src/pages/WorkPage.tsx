import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialContainer } from '../components/EditorialContainer';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { projects } from '../data/projects';
import { researchDomains } from '../data/researchGraph';
import { filterProjects } from '../lib/portfolioLogic';
import { ResearchDomainId } from '../types/portfolio';

export function WorkPage() {
  const [domainFilter, setDomainFilter] = useState<ResearchDomainId | 'all'>('all');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const visibleProjects = useMemo(
    () => filterProjects(projects, domainFilter),
    [domainFilter],
  );

  return (
    <>
      <SeoHead
        title="Work"
        description="Machine-learning systems, research experiments, and public engineering projects with problem statements, evidence, and current status."
        path="/work"
      />

      <section className="pt-12 pb-20 md:pt-20 md:pb-28">
        <EditorialContainer>
          <div className="border-b border-[#DCDDD5] pb-10 md:pb-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#656A67]">
              WORK ARCHIVE / {String(projects.length).padStart(2, '0')} ENTRIES
            </p>
            <h1 className="editorial-headline mt-5 font-sans text-4xl font-bold tracking-[-0.04em] text-[#17191B] sm:text-6xl lg:text-7xl leading-[0.96]">
              Selected work &amp; experiments.
            </h1>
            <p className="article-prose mt-6 max-w-[65ch] text-base sm:text-lg leading-[1.65] text-[#656A67]">
              From turning scanned Khmer documents into editable text to investigating smaller language models and accountable AI coding teams, each case study explains the problem, what I built, the evidence and what remains unresolved.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#DCDDD5] pb-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by research domain">
              <button
                type="button"
                onClick={() => setDomainFilter('all')}
                aria-pressed={domainFilter === 'all'}
                className={`min-h-[44px] px-3 py-2 font-mono text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  domainFilter === 'all'
                    ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                    : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#17191B] hover:border-[#17191B]'
                }`}
              >
                All ({projects.length})
              </button>
              {researchDomains.map((domain) => {
                const active = domainFilter === domain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setDomainFilter(domain.id)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-3 py-2 font-mono text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                        : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#17191B] hover:border-[#17191B]'
                    }`}
                  >
                    {domain.shortLabel}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs text-[#656A67] tabular-nums">
              Showing {visibleProjects.length} of {projects.length}
            </span>
          </div>

          {visibleProjects.length === 0 ? (
            <div className="border-b border-[#DCDDD5] py-14 text-center">
              <p className="font-sans text-lg font-semibold text-[#17191B]">
                No projects match this research domain.
              </p>
              <p className="mt-2 text-sm text-[#656A67]">
                The selected filter has no matching entries. Reset to browse all {projects.length} projects.
              </p>
              <button
                type="button"
                onClick={() => setDomainFilter('all')}
                className="mt-5 inline-flex min-h-[44px] items-center border border-[#17191B] px-4 py-2 font-mono text-xs text-[#17191B] hover:border-[#485BFF] hover:text-[#485BFF] transition-colors cursor-pointer"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#DCDDD5]">
              {visibleProjects.map((project, idx) => (
                <article
                  key={project.slug}
                  onMouseEnter={() => setHoveredSlug(project.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className="py-10 md:py-14"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#656A67]">
                        <span className="text-[#485BFF] font-medium">{project.index}</span>
                        <span aria-hidden="true">/</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.statusLabel}</span>
                      </div>

                      <h2 className="mt-4 font-sans text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191B]">
                        <Link
                          to={`/work/${project.slug}`}
                          className="hover:text-[#485BFF] transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="mt-3 font-serif italic text-xl leading-snug text-[#3548D5]">{project.tagline}</p>
                      <p className="article-prose mt-4 text-base sm:text-lg leading-[1.6] text-[#17191B] max-w-[56ch]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-[#656A67]">
                        {project.technicalFocus.map((focus, fIdx) => (
                          <span key={focus}>
                            {focus}
                            {fIdx < project.technicalFocus.length - 1 && (
                              <span className="ml-4 text-[#DCDDD5]" aria-hidden="true">·</span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-6">
                        <Link
                          to={`/work/${project.slug}`}
                          className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#17191B] underline decoration-[#485BFF] underline-offset-4 hover:text-[#485BFF]"
                        >
                          <span>Open Case Study</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>

                        {project.repositoryUrl && (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs text-[#656A67] hover:text-[#485BFF] transition-colors"
                          >
                            <span>{project.repositoryNote || 'GitHub Repository'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <Link
                        to={`/work/${project.slug}`}
                        aria-label={`View ${project.title} case study`}
                        className="block border border-[#DCDDD5] bg-[#EFEFE8]/45 p-4 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <ProjectArtwork
                          type={project.diagramType}
                          isActive={hoveredSlug === project.slug}
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </EditorialContainer>
      </section>
    </>
  );
}
