import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { fieldNotes } from '../data/notes';
import { ResearchChartFigure } from '../components/diagrams/ResearchNoteFigure';
import { SeoHead } from '../components/SeoHead';
import { EditorialContainer } from '../components/EditorialContainer';
import { ProjectArchitectureDiagram } from '../components/diagrams/ProjectArchitectureDiagram';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    return <NotFoundPage />;
  }

  const project = projects[projectIndex];
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;
  const { caseStudy } = project;
  const relatedNotes = fieldNotes.filter((note) => note.relatedProjectSlugs.includes(project.slug));
  const evidenceSlug: Record<string, string> = {
    'fintech-ocr': 'designing-efficient-khmer-ocr-architectures',
    'ftc-struct': 'ftc-struct-geometry-first-document-ocr',
    murmur: 'investigating-bounded-communication-between-ai-agents',
    pmm: 'experiments-in-predictive-memory',
    quintet: 'measuring-agent-coordination-overhead',
    eidavyr: 'controls-before-model-capacity',
    'khmer-tts': 'language-technologies-for-underrepresented-scripts',
  };
  const evidenceNote = relatedNotes.find((note) => note.slug === evidenceSlug[project.slug]);
  const evidenceCharts = evidenceNote?.blocks.filter((block) => block.type === 'chart') ?? [];
  const evidenceFigures = project.slug === 'ftc-struct'
    ? evidenceCharts.filter((chart) => /layout mAP|latency/i.test(chart.title)).slice(0, 2)
    : evidenceCharts.slice(0, 2);

  const sections = [
    { id: 'introduction', num: '01', title: 'What it is', body: caseStudy.editorialIntro },
    { id: 'problem', num: '02', title: 'Why it matters', body: caseStudy.problemQuestion },
    { id: 'motivation', num: '03', title: 'Design approach', body: caseStudy.motivationHypothesis },
    { id: 'architecture', num: '04', title: 'How it works', body: caseStudy.architectureDesign },
    { id: 'implementation', num: '05', title: 'What I built', body: caseStudy.implementationDetails },
    { id: 'methodology', num: '06', title: 'How I evaluate it', body: caseStudy.experimentalMethodology },
    { id: 'observations', num: '07', title: 'What the evidence shows', body: caseStudy.resultsObservations },
    { id: 'limitations', num: '08', title: 'What it does not yet solve', body: caseStudy.limitationsLessons },
    { id: 'status', num: '09', title: 'Where it goes next', body: caseStudy.currentStatus },
  ];

  return (
    <>
      <SeoHead
        title={project.title}
        description={project.summary}
        path={`/work/${project.slug}`}
      />

      <article className="pt-10 pb-20 md:pt-16 md:pb-28">
        <EditorialContainer>
          {/* Breadcrumb */}
          <div className="border-b border-[#DCDDD5] pb-5 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#656A67] hover:text-[#485BFF] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Work Archive</span>
            </Link>

            <span className="font-mono text-xs text-[#656A67]">
              CASE STUDY {project.index} / {project.statusLabel.toUpperCase()}
            </span>
          </div>

          {/* Case Study Header */}
          <header className="mt-10 md:mt-14 border-b border-[#DCDDD5] pb-12">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#485BFF]">
              {project.category}
            </p>
            <h1 className="editorial-headline mt-4 font-sans text-4xl font-bold tracking-[-0.04em] text-[#17191B] sm:text-6xl lg:text-7xl leading-[0.96]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[58ch] font-serif italic text-2xl sm:text-3xl leading-[1.2] text-[#3548D5]">{project.tagline}</p>
            <p className="article-prose mt-5 max-w-[65ch] text-lg sm:text-xl leading-[1.6] text-[#17191B]">
              {project.summary}
            </p>
            <dl className="mt-9 grid gap-5 border-y border-[#DCDDD5] py-6 sm:grid-cols-3">
              {project.highlights.map((item) => (
                <div key={item.label} className="min-w-0 border-l-2 border-[#485BFF] pl-4">
                  <dt className="font-mono text-xs text-[#656A67]">{item.label}</dt>
                  <dd className="mt-1 font-sans text-2xl sm:text-3xl font-bold tracking-[-0.035em] text-[#17191B] [overflow-wrap:anywhere]">{item.value}</dd>
                  <dd className="mt-2 text-sm leading-relaxed text-[#656A67]">{item.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-[#656A67]">
                {project.technicalFocus.map((focus, i) => (
                  <span key={focus}>
                    {focus}
                    {i < project.technicalFocus.length - 1 && (
                      <span className="ml-4 text-[#DCDDD5]" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>

              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#17191B] px-4 py-2 font-mono text-xs text-[#17191B] hover:border-[#485BFF] hover:text-[#485BFF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{project.repositoryNote || 'View Repository'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </header>

          {/* Interactive Technical Diagram */}
          <div className="mt-12">
            <ProjectArchitectureDiagram key={project.slug} kind={project.diagramType} projectTitle={project.title} />
          </div>

          {/* 10-Section Case Study Grid with Sticky Side Index */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="hidden lg:block lg:col-span-3">
              <nav
                aria-label="Case study sections"
                className="sticky top-24 border-t border-[#DCDDD5] pt-4 space-y-2.5"
              >
                <span className="block font-mono text-xs uppercase tracking-[0.1em] text-[#656A67] mb-3">
                  Sections
                </span>
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block font-mono text-xs text-[#656A67] hover:text-[#485BFF] transition-colors"
                  >
                    {sec.num} · {sec.title}
                  </a>
                ))}
                <a
                  href="#references"
                  className="block font-mono text-xs text-[#656A67] hover:text-[#485BFF] transition-colors"
                >
                  10 · Explore further
                </a>
              </nav>
            </aside>

            <div className="min-w-0 lg:col-span-9 space-y-12">
              {sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 border-t border-[#DCDDD5] pt-6"
                >
                  <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
                    <div className="xl:col-span-4">
                      <span className="font-mono text-xs text-[#485BFF]">{sec.num}</span>
                      <h2 className="mt-1 font-sans text-xl font-semibold tracking-[-0.02em] text-[#17191B]">
                        {sec.title}
                      </h2>
                    </div>
                    <div className="min-w-0 xl:col-span-8">
                      <p className="article-prose text-base sm:text-[17px] leading-[1.75] text-[#17191B] max-w-[66ch]">
                        {sec.body}
                      </p>

                      {sec.id === 'observations' && evidenceFigures.map((figure, i) => figure.type === 'chart' ? <ResearchChartFigure key={figure.figureNumber} block={{ ...figure, figureNumber: `FIG. RESULT ${i + 1}` }} /> : null)}

                      {sec.id === 'implementation' && caseStudy.codeExcerpt && (
                        <figure className="mt-6 border border-[#DCDDD5] bg-[#EFEFE8]/55">
                          <div className="flex items-center justify-between border-b border-[#DCDDD5] px-4 py-2 font-mono text-xs text-[#656A67]">
                            <span>EXCERPT · {caseStudy.codeExcerpt.language.toUpperCase()}</span>
                            <span>CONCEPTUAL INTERFACE</span>
                          </div>
                          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#17191B]">
                            <code>{caseStudy.codeExcerpt.code}</code>
                          </pre>
                          <figcaption className="border-t border-[#DCDDD5] px-4 py-2.5 font-serif italic text-xs text-[#656A67]">
                            {caseStudy.codeExcerpt.caption}
                          </figcaption>
                        </figure>
                      )}
                    </div>
                  </div>
                </section>
              ))}

              {/* 10. References & Repository */}
              <section id="references" className="scroll-mt-24 border-t border-[#DCDDD5] pt-6">
                <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
                  <div className="xl:col-span-4">
                    <span className="font-mono text-xs text-[#485BFF]">10</span>
                    <h2 className="mt-1 font-sans text-xl font-semibold tracking-[-0.02em] text-[#17191B]">
                      Explore further
                    </h2>
                  </div>
                  <div className="xl:col-span-8">
                    <ul className="divide-y divide-[#DCDDD5] border-y border-[#DCDDD5]">
                      {caseStudy.references.map((ref) => {
                        const isInternal = ref.url?.startsWith('/');
                        return (
                          <li key={ref.label} className="py-3.5">
                            {ref.url ? (
                              isInternal ? (
                                <Link
                                  to={ref.url}
                                  className="group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                                >
                                  <span>{ref.label}</span>
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </Link>
                              ) : (
                                <a
                                  href={ref.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                                >
                                  <span>{ref.label}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              )
                            ) : (
                              <span className="font-sans text-sm font-medium text-[#17191B]">
                                {ref.label}
                              </span>
                            )}
                            {ref.note && (
                              <span className="mt-0.5 block font-mono text-xs text-[#656A67]">
                                {ref.note}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {relatedNotes.length > 0 && (
            <section className="mt-16 border-t border-[#DCDDD5] pt-6">
              <h2 className="font-sans text-2xl font-bold text-[#17191B]">Read the research behind this project.</h2>
              <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {relatedNotes.map((note) => (
                  <Link key={note.slug} to={`/notes/${note.slug}`} className="group border-b border-[#DCDDD5] py-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-sans text-lg font-semibold leading-snug text-[#17191B] group-hover:text-[#485BFF]">{note.title}</h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#656A67]" aria-hidden="true" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#656A67]">{note.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Next / Previous Project Navigation */}
          <nav
            aria-label="Adjacent case studies"
            className="mt-20 border-t border-[#DCDDD5] pt-8 grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            <div>
              {prevProject && (
                <Link to={`/work/${prevProject.slug}`} className="group block">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#656A67]">
                    ← Previous Project
                  </span>
                  <span className="mt-1.5 block font-sans text-xl font-semibold text-[#17191B] group-hover:text-[#485BFF] transition-colors">
                    {prevProject.index} · {prevProject.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {nextProject && (
                <Link to={`/work/${nextProject.slug}`} className="group block">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#656A67]">
                    Next Project →
                  </span>
                  <span className="mt-1.5 block font-sans text-xl font-semibold text-[#17191B] group-hover:text-[#485BFF] transition-colors">
                    {nextProject.index} · {nextProject.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </EditorialContainer>
      </article>
    </>
  );
}
