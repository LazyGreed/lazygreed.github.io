import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SeoHead } from '../components/SeoHead';
import { EditorialContainer } from '../components/EditorialContainer';
import { SectionHeading } from '../components/SectionHeading';
import { HeroStatement } from '../components/HeroStatement';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { ResearchGraph } from '../components/ResearchGraph';
import { projects } from '../data/projects';
import { fieldNotes } from '../data/notes';

export function HomePage() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const fintechOcr = projects.find((p) => p.slug === 'fintech-ocr')!;
  const featuredSecond = projects.find((p) => p.featuredRank === 2)!;
  const featuredThird = projects.find((p) => p.featuredRank === 3)!;

  return (
    <>
      <SeoHead path="/" />

      {/* Section 01 — Monumental Hero */}
      <HeroStatement />

      {/* Section 02 — Selected Work (Asymmetric Editorial Showcase) */}
      <section id="selected-work" className="scroll-mt-20 py-16 md:py-28">
        <EditorialContainer>
          <SectionHeading
            label="01 / SELECTED WORK"
            actionLabel={`All ${projects.length} projects`}
            actionTo="/work"
          />

          {/* Featured #1: FinTech OCR (Dominant asymmetric feature block) */}
          <article
            onMouseEnter={() => setHoveredSlug(fintechOcr.slug)}
            onMouseLeave={() => setHoveredSlug(null)}
            className="mt-10 md:mt-14 border-b border-[#DCDDD5] pb-12 md:pb-16"
          >
            <Link
              to={`/work/${fintechOcr.slug}`}
              className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#656A67]">
                    <span className="text-[#485BFF] font-medium">{fintechOcr.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{fintechOcr.category}</span>
                  </div>

                  <h3 className="mt-4 font-sans text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-[#17191B] group-hover:text-[#485BFF] transition-colors duration-200">
                    {fintechOcr.title}
                  </h3>

                  <p className="article-prose mt-4 text-base sm:text-lg leading-[1.6] text-[#17191B]">
                    {fintechOcr.summary}
                  </p>
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[#DCDDD5] pt-4">
                  {fintechOcr.highlights.slice(0, 2).map((item) => (
                    <div key={item.label} className="min-w-0 border-l-2 border-[#485BFF] pl-3">
                      <dt className="text-xs leading-snug text-[#656A67]">{item.label}</dt>
                      <dd className="mt-1 font-sans font-semibold text-xl sm:text-2xl tracking-tight text-[#17191B] [overflow-wrap:anywhere]">{item.value}</dd>
                      <dd className="mt-1 text-xs leading-relaxed text-[#656A67]">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCDDD5] pt-4">
                  <span className="font-mono text-xs text-[#656A67]">
                    {fintechOcr.statusLabel} · Khmer–English Pipeline
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.06em] text-[#17191B] group-hover:text-[#485BFF] transition-colors">
                    <span>Read Case Study</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 border border-[#DCDDD5] bg-[#EFEFE8]/45 p-4 sm:p-6 transition-transform duration-300 group-hover:-translate-y-0.5">
                <ProjectArtwork
                  type={fintechOcr.diagramType}
                  isActive={hoveredSlug === fintechOcr.slug}
                />
              </div>
            </Link>
          </article>

          {/* Featured #2 & #3: FTC-Struct & Quintet (Uniform, horizontally aligned pair) */}
          <div className="mt-12 md:mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-10 lg:items-stretch">
            {/* Second featured project */}
            <article
              onMouseEnter={() => setHoveredSlug(featuredSecond.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              className="border-b border-[#DCDDD5] pb-10 lg:border-b-0 lg:border-r lg:pr-10 lg:pb-0"
            >
              <Link to={`/work/${featuredSecond.slug}`} className="group flex h-full flex-col">
                <div className="border border-[#DCDDD5] bg-[#EFEFE8]/40 p-5 sm:p-6 h-[240px] sm:h-[260px] flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5">
                  <ProjectArtwork
                    type={featuredSecond.diagramType}
                    isActive={hoveredSlug === featuredSecond.slug}
                    className="max-h-full w-full"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-[#656A67]">
                  <span className="text-[#485BFF] font-medium">{featuredSecond.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{featuredSecond.category}</span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191B] group-hover:text-[#485BFF] transition-colors duration-200">
                    {featuredSecond.title}
                  </h3>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#656A67] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#485BFF]"
                    aria-hidden="true"
                  />
                </div>

                <p className="article-prose mt-3 text-base leading-[1.6] text-[#17191B] max-w-[54ch]">
                  {featuredSecond.summary}
                </p>
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[#DCDDD5] pt-4">
                  {featuredSecond.highlights.slice(1, 3).map((item) => (
                    <div key={item.label} className="min-w-0 border-l-2 border-[#485BFF] pl-3">
                      <dt className="text-xs leading-snug text-[#656A67]">{item.label}</dt>
                      <dd className="mt-1 font-sans font-semibold text-xl sm:text-2xl tracking-tight text-[#17191B] [overflow-wrap:anywhere]">{item.value}</dd>
                      <dd className="mt-1 text-xs leading-relaxed text-[#656A67]">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 font-mono text-xs text-[#656A67]">{featuredSecond.statusLabel}</p>
              </Link>
            </article>

            {/* Third featured project */}
            <article
              onMouseEnter={() => setHoveredSlug(featuredThird.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
            >
              <Link to={`/work/${featuredThird.slug}`} className="group flex h-full flex-col">
                <div className="border border-[#DCDDD5] bg-[#EFEFE8]/40 p-5 sm:p-6 h-[240px] sm:h-[260px] flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5">
                  <ProjectArtwork
                    type={featuredThird.diagramType}
                    isActive={hoveredSlug === featuredThird.slug}
                    className="max-h-full w-full"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-[#656A67]">
                  <span className="text-[#485BFF] font-medium">{featuredThird.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{featuredThird.category}</span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191B] group-hover:text-[#485BFF] transition-colors duration-200">
                    {featuredThird.title}
                  </h3>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#656A67] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#485BFF]"
                    aria-hidden="true"
                  />
                </div>

                <p className="article-prose mt-3 text-base leading-[1.6] text-[#17191B] max-w-[54ch]">
                  {featuredThird.summary}
                </p>
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[#DCDDD5] pt-4">
                  {featuredThird.highlights.filter((_, index) => index === 0 || index === 2).map((item) => (
                    <div key={item.label} className="min-w-0 border-l-2 border-[#485BFF] pl-3">
                      <dt className="text-xs leading-snug text-[#656A67]">{item.label}</dt>
                      <dd className="mt-1 font-sans font-semibold text-xl sm:text-2xl tracking-tight text-[#17191B] [overflow-wrap:anywhere]">{item.value}</dd>
                      <dd className="mt-1 text-xs leading-relaxed text-[#656A67]">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 font-mono text-xs text-[#656A67]">{featuredThird.statusLabel}</p>
              </Link>
            </article>
          </div>
          <div className="mt-12 md:mt-16 border-t border-[#DCDDD5] pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="font-sans text-2xl font-bold tracking-[-0.025em] text-[#17191B]">Explore all the systems.</h3>
              <Link to="/work" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs text-[#17191B] underline decoration-[#485BFF] underline-offset-4 hover:text-[#485BFF]">Explore the full archive <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-x-8 md:grid-cols-2">
              {projects.filter((project) => !project.featuredRank).map((project) => (
                <Link key={project.slug} to={`/work/${project.slug}`} className="group flex min-w-0 items-start gap-4 border-b border-[#DCDDD5] py-4">
                  <span className="pt-1 font-mono text-xs text-[#485BFF]">{project.index}</span>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-sans text-lg font-semibold text-[#17191B] group-hover:text-[#485BFF]">{project.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#17191B]">{project.tagline}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#656A67]">{project.statusLabel}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#656A67] group-hover:text-[#485BFF]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </EditorialContainer>
      </section>

      {/* Section 03 — Research Landscape */}
      <section id="research-landscape" className="scroll-mt-20 py-16 md:py-28 border-t border-[#DCDDD5]">
        <EditorialContainer>
          <SectionHeading label="02 / RESEARCH LANDSCAPE" />
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <h3 className="lg:col-span-6 editorial-headline font-sans text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#17191B]">
              Where ideas become systems.
            </h3>
            <p className="article-prose lg:col-span-6 text-base leading-[1.6] text-[#656A67] max-w-[60ch]">
              Explore how my projects connect: reading documents, learning and memory, speech, AI agents and the systems that make these ideas usable. Select a topic or a project to discover its purpose.
            </p>
          </div>

          <ResearchGraph />
        </EditorialContainer>
      </section>

      {/* Section 04 — Selected Notes */}
      <section id="field-notes" className="scroll-mt-20 py-16 md:py-28 border-t border-[#DCDDD5]">
        <EditorialContainer>
          <SectionHeading
            label="03 / FIELD NOTES"
            actionLabel={`All ${fieldNotes.length} notes`}
            actionTo="/notes"
          />

          <div className="mt-4 divide-y divide-[#DCDDD5]">
            {fieldNotes.slice(0, 5).map((note) => (
              <article key={note.slug} className="py-7 md:py-9">
                <Link
                  to={`/notes/${note.slug}`}
                  className="group grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline"
                >
                  <div className="md:col-span-3 flex flex-wrap items-center gap-3 font-mono text-xs text-[#656A67]">
                    <span className="text-[#17191B]">{note.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{note.dateLabel || note.statusNote}</span>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#17191B] group-hover:text-[#485BFF] transition-colors duration-150">
                      {note.title}
                    </h3>
                    <p className="article-prose mt-2 text-sm sm:text-base leading-[1.6] text-[#656A67]">
                      {note.summary}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
                    <span className="font-mono text-xs text-[#656A67]">
                      {note.category}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#656A67] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#485BFF]"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </EditorialContainer>
      </section>

      {/* Section 05 — About Preview */}
      <section
        id="about-preview"
        className="scroll-mt-20 py-14 md:py-20 border-t border-[#DCDDD5]"
      >
        <EditorialContainer>
          <SectionHeading
            label="04 / ABOUT"
            rightLabel="A LITTLE ABOUT ME"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 md:mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5">
              <h3 className="editorial-headline max-w-[14ch] font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.05] text-[#17191B]">
                I follow questions into code.
              </h3>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="article-prose space-y-4 text-base sm:text-lg leading-[1.7] text-[#17191B] max-w-[60ch]">
                <p>
                  I&apos;m a machine learning engineer working on practical AI and the research behind it.
                </p>
                <p>
                  I build systems that turn Khmer documents into editable information, investigate what small models can learn, and design AI workflows whose results can be independently checked. Each project and article explains its purpose, implementation and evidence.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#DCDDD5] pt-5 font-mono text-xs tracking-[0.08em] text-[#17191B]">
                <span>LANGUAGE SYSTEMS</span>
                <span className="text-[#485BFF]" aria-hidden="true">/</span>
                <span>MODEL RESEARCH</span>
                <span className="text-[#485BFF]" aria-hidden="true">/</span>
                <span>APPLIED AI</span>
              </div>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-1.5 font-sans text-sm sm:text-base font-semibold text-[#17191B] underline decoration-[#485BFF] underline-offset-4 hover:text-[#485BFF] transition-colors"
                >
                  <span>More about me</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </EditorialContainer>
      </section>
    </>
  );
}
