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
        <figcaption className="border-t border-[#DCDDD5] px-4 py-2.5 font-sans text-sm leading-relaxed text-[#656A67]">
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
            <h1 className="editorial-headline mt-4 max-w-[25ch] font-sans text-4xl font-bold tracking-[-0.035em] text-[#17191B] sm:text-5xl lg:text-6xl leading-[1.08]">
              {note.title}
            </h1>
            <p className="article-prose mt-6 max-w-[65ch] text-lg sm:text-xl leading-[1.6] text-[#656A67]">
              {note.summary}
            </p>
          </header>

          {/* Reading Layout + Sticky TOC */}
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-3 space-y-8">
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
              <div className="min-w-0 max-w-[76ch]">
                {note.keyTakeaways && note.keyTakeaways.length > 0 && (
                  <section aria-labelledby="key-findings" className="mb-9 border-l-2 border-[#485BFF] bg-[#EFEFE8]/65 p-5 sm:p-7">
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#3548D5]">In brief</p>
                    <h2 id="key-findings" className="mt-2 text-2xl font-sans font-semibold tracking-tight text-[#17191B]">What you should know</h2>
                    <ol className="mt-5 space-y-4">
                      {note.keyTakeaways.map((finding, i) => (
                        <li key={finding} className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-3">
                          <span aria-hidden="true" className="font-mono text-xs text-[#3548D5]">{String(i + 1).padStart(2, '0')}</span>
                          <p className="article-prose text-base leading-relaxed text-[#17191B]">{finding}</p>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
                {note.terms && note.terms.length > 0 && (
                  <details className="mb-9 border-y border-[#DCDDD5] py-4">
                    <summary className="cursor-pointer font-sans text-base font-semibold text-[#17191B] hover:text-[#3548D5]">Key terms, explained ({note.terms.length})</summary>
                    <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                      {note.terms.map((entry) => (
                        <div key={entry.term} className="min-w-0">
                          <dt className="font-sans text-sm font-semibold text-[#3548D5]">{entry.term}</dt>
                          <dd className="mt-1 text-sm leading-relaxed text-[#656A67] [overflow-wrap:anywhere]">{entry.definition}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                )}
                {note.blocks.map((block, idx) => {
                  switch (block.type) {
                    case 'paragraph':
                      return (
                        <p
                          key={idx}
                          className="article-prose my-5 max-w-[68ch] text-[17px] sm:text-[18px] leading-[1.78] text-[#17191B]"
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
                          className="my-5 list-decimal pl-6 space-y-2.5 text-[17px] leading-[1.75] text-[#17191B] max-w-[68ch]"
                        >
                          {block.items.map((item) => (
                            <li key={item} className="article-prose">{item}</li>
                          ))}
                        </ol>
                      ) : (
                        <ul
                          key={idx}
                          className="my-5 list-disc pl-6 space-y-2.5 text-[17px] leading-[1.75] text-[#17191B] max-w-[68ch]"
                        >
                          {block.items.map((item) => (
                            <li key={item} className="article-prose">{item}</li>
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
                        <figure key={idx} className="my-8 border border-[#DCDDD5] bg-[#EFEFE8]/55 p-5 sm:p-7">
                          <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-[#3548D5]">Mathematical explanation</p>
                          <div className="font-sans text-lg sm:text-xl leading-relaxed font-medium tabular-nums text-[#17191B] [overflow-wrap:anywhere]">
                            {block.formula}
                          </div>
                          {block.caption && (
                            <figcaption className="article-prose mt-4 text-sm leading-relaxed text-[#656A67]">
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
                          <table className="w-full border-collapse text-left tabular-nums">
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
                                      className="px-4 py-3.5 text-sm leading-relaxed text-[#17191B]"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          {block.caption && (
                            <figcaption className="border-t border-[#DCDDD5] px-4 py-2.5 font-sans text-sm leading-relaxed text-[#656A67]">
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
                    <p className="mt-3 text-sm leading-relaxed text-[#656A67]">Public references are linked where available. Some results come from unpublished research; the article explains the methods, evidence and limitations without requiring repository access.</p>
                    <ol className="mt-4 space-y-3">
                      {note.footnotes.map((fn) => (
                        <li
                          key={fn.id}
                          className="flex items-baseline gap-3 text-sm leading-relaxed text-[#656A67]"
                        >
                          <span className="font-mono text-xs text-[#485BFF]">[{fn.id}]</span>
                          <div className="min-w-0">
                            <p className="article-prose">{fn.text}</p>
                            {fn.url && (
                              <a href={fn.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#3548D5] underline underline-offset-2">
                                View public source <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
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
