import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
import { fieldNotes } from '../data/notes';
import { projects } from '../data/projects';
import {
  estimateReadingMinutes,
  extractTableOfContents,
} from '../lib/portfolioLogic';
import { SeoHead } from '../components/SeoHead';
import { EditorialContainer } from '../components/EditorialContainer';
import { NoteInlineDiagram } from '../components/diagrams/NoteInlineDiagram';
import { ResearchChartFigure, ResearchFlowFigure } from '../components/diagrams/ResearchNoteFigure';
import { NotFoundPage } from './NotFoundPage';

function CodeBlock({
  code,
  language,
  caption,
}: {
  code: string;
  language: string;
  caption?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure className="my-8 border border-[#DCDDD5] bg-[#EFEFE8]/55">
      <div className="flex items-center justify-between border-b border-[#DCDDD5] px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#656A67]">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#656A67] hover:text-[#17191B] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#485BFF]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-sm leading-relaxed text-[#17191B]">
        <code>{code}</code>
      </pre>
      {caption && (
        <figcaption className="border-t border-[#DCDDD5] px-4 py-2.5 font-serif italic text-xs text-[#656A67]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function NoteArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const note = fieldNotes.find((n) => n.slug === slug);

  const toc = useMemo(
    () => (note ? extractTableOfContents(note.blocks) : []),
    [note],
  );
  const readingMinutes = useMemo(
    () => (note ? estimateReadingMinutes(note.blocks) : 1),
    [note],
  );

  if (!note) {
    return <NotFoundPage />;
  }

  const relatedProjects = projects.filter((p) =>
    note.relatedProjectSlugs.includes(p.slug),
  );

  return (
    <>
      <SeoHead
        title={note.title}
        description={note.summary}
        path={`/notes/${note.slug}`}
      />

      <article className="pt-10 pb-20 md:pt-16 md:pb-28">
        <EditorialContainer>
          {/* Breadcrumb */}
          <div className="border-b border-[#DCDDD5] pb-5 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/notes"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#656A67] hover:text-[#485BFF] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Field Notes</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#656A67] tabular-nums">
              <span>{note.index}</span>
              <span aria-hidden="true">·</span>
              <span>{note.dateLabel || note.statusNote}</span>
              <span aria-hidden="true">·</span>
              <span>{readingMinutes} min read</span>
            </div>
          </div>

          {/* Article Header */}
          <header className="mt-10 md:mt-14 border-b border-[#DCDDD5] pb-10">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#485BFF]">
              {note.category}
            </p>
            <h1 className="editorial-headline mt-4 max-w-[18ch] font-sans text-4xl font-bold tracking-[-0.035em] text-[#17191B] sm:text-5xl lg:text-6xl leading-[1.0]">
              {note.title}
            </h1>
            <p className="mt-6 max-w-[65ch] text-lg sm:text-xl leading-[1.6] text-[#656A67]">
              {note.summary}
            </p>
          </header>

          {/* Reading Layout + Sticky TOC */}
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24 space-y-8">
                {toc.length > 0 && (
                  <nav aria-label="Article table of contents" className="border-t border-[#DCDDD5] pt-4">
                    <span className="block font-mono text-xs uppercase tracking-[0.1em] text-[#656A67] mb-3">
                      Contents
                    </span>
                    <ul className="space-y-2">
                      {toc.map((entry) => (
                        <li key={entry.id}>
                          <a
                            href={`#${entry.id}`}
                            className={`block text-xs leading-snug text-[#656A67] hover:text-[#485BFF] transition-colors ${
                              entry.level === 3 ? 'pl-3' : ''
                            }`}
                          >
                            {entry.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}

                {relatedProjects.length > 0 && (
                  <div className="border-t border-[#DCDDD5] pt-4">
                    <span className="block font-mono text-xs uppercase tracking-[0.1em] text-[#656A67] mb-3">
                      Connected Work
                    </span>
                    <ul className="space-y-2.5">
                      {relatedProjects.map((proj) => (
                        <li key={proj.slug}>
                          <Link
                            to={`/work/${proj.slug}`}
                            className="group inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                          >
                            <span>{proj.title}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#656A67] group-hover:text-[#485BFF]" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-9">
              <div className="min-w-0 max-w-[68ch]">
                {note.blocks.map((block, idx) => {
                  switch (block.type) {
                    case 'paragraph':
                      return (
                        <p
                          key={idx}
                          className="my-5 text-[17px] sm:text-[18px] leading-[1.7] text-[#17191B] text-left md:text-justify md:hyphens-auto [overflow-wrap:anywhere]"
                        >
                          {block.text}
                        </p>
                      );

                    case 'heading':
                      return block.level === 2 ? (
                        <h2
                          key={idx}
                          id={block.id}
                          className="scroll-mt-24 mt-12 mb-4 font-sans text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#17191B]"
                        >
                          {block.text}
                        </h2>
                      ) : (
                        <h3
                          key={idx}
                          id={block.id}
                          className="scroll-mt-24 mt-8 mb-3 font-sans text-xl font-semibold text-[#17191B]"
                        >
                          {block.text}
                        </h3>
                      );

                    case 'list':
                      return block.ordered ? (
                        <ol
                          key={idx}
                          className="my-5 list-decimal pl-6 space-y-2.5 text-[17px] leading-[1.65] text-[#17191B]"
                        >
                          {block.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ol>
                      ) : (
                        <ul
                          key={idx}
                          className="my-5 list-disc pl-6 space-y-2.5 text-[17px] leading-[1.65] text-[#17191B]"
                        >
                          {block.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      );

                    case 'code':
                      return (
                        <CodeBlock
                          key={idx}
                          code={block.code}
                          language={block.language}
                          caption={block.caption}
                        />
                      );

                    case 'math':
                      return (
                        <figure key={idx} className="my-8 border-y border-[#DCDDD5] py-5">
                          <div className="overflow-x-auto font-mono text-sm sm:text-base text-[#17191B]">
                            {block.formula}
                          </div>
                          {block.caption && (
                            <figcaption className="mt-2 font-serif italic text-xs text-[#656A67]">
                              {block.caption}
                            </figcaption>
                          )}
                        </figure>
                      );

                    case 'pullquote':
                      return (
                        <blockquote
                          key={idx}
                          className="my-10 border-y border-[#DCDDD5] py-6 font-serif italic text-2xl sm:text-3xl leading-[1.35] text-[#17191B]"
                        >
                          “{block.quote}”
                        </blockquote>
                      );

                    case 'table':
                      return (
                        <figure key={idx} className="my-8 overflow-x-auto border border-[#DCDDD5]">
                          <table className="w-full border-collapse text-left">
                            <thead>
                              <tr className="border-b border-[#DCDDD5] bg-[#EFEFE8]">
                                {block.headers.map((h) => (
                                  <th
                                    key={h}
                                    className="px-4 py-2.5 font-mono text-xs uppercase tracking-[0.06em] text-[#656A67]"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#DCDDD5]">
                              {block.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="px-4 py-3 text-sm leading-relaxed text-[#17191B]"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          {block.caption && (
                            <figcaption className="border-t border-[#DCDDD5] px-4 py-2.5 font-serif italic text-xs text-[#656A67]">
                              {block.caption}
                            </figcaption>
                          )}
                        </figure>
                      );

                    case 'chart':
                      return <ResearchChartFigure key={idx} block={block} />;

                    case 'flow':
                      return <ResearchFlowFigure key={idx} block={block} />;

                    case 'diagram':
                      return (
                        <NoteInlineDiagram
                          key={idx}
                          kind={block.diagramKind}
                          figureNumber={block.figureNumber}
                          caption={block.caption}
                        />
                      );
                  }
                })}

                {/* Footnotes */}
                {note.footnotes.length > 0 && (
                  <section className="mt-14 border-t border-[#DCDDD5] pt-6">
                    <h2 className="font-mono text-xs uppercase tracking-[0.1em] text-[#656A67]">
                      Notes &amp; References
                    </h2>
                    <ol className="mt-4 space-y-2.5">
                      {note.footnotes.map((fn) => (
                        <li
                          key={fn.id}
                          className="flex items-baseline gap-3 text-sm leading-relaxed text-[#656A67]"
                        >
                          <span className="font-mono text-xs text-[#485BFF]">[{fn.id}]</span>
                          <span>{fn.text}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>
            </div>
          </div>
        </EditorialContainer>
      </article>
    </>
  );
}
