import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialContainer } from '../components/EditorialContainer';
import { fieldNotes } from '../data/notes';
import {
  estimateReadingMinutes,
  filterNotes,
  getUniqueNoteCategories,
} from '../lib/portfolioLogic';

export function NotesPage() {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const categories = useMemo(() => getUniqueNoteCategories(fieldNotes), []);
  const visibleNotes = useMemo(
    () => filterNotes(fieldNotes, categoryFilter),
    [categoryFilter],
  );

  return (
    <>
      <SeoHead
        title="Field Notes"
        description="Self-contained research articles on document AI, efficient language models, speech and AI agents, with diagrams, experiments and explanations."
        path="/notes"
      />

      <section className="pt-12 pb-20 md:pt-20 md:pb-28">
        <EditorialContainer>
          <div className="border-b border-[#DCDDD5] pb-10 md:pb-14">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#656A67]">
              03 / FIELD NOTES &amp; WORKING DRAFTS
            </p>
            <h1 className="editorial-headline mt-5 font-sans text-4xl font-bold tracking-[-0.04em] text-[#17191B] sm:text-6xl lg:text-7xl leading-[0.96]">
              Field Notes.
            </h1>
            <p className="article-prose mt-6 max-w-[65ch] text-base sm:text-lg leading-[1.65] text-[#656A67]">
              Each article starts with a real problem, explains the mechanism and shows what the experiments found. No repository access or prior knowledge of my work is required. Research drafts distinguish measured findings from open questions.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DCDDD5] pb-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter notes by category">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                aria-pressed={categoryFilter === 'all'}
                className={`min-h-[44px] px-3 py-2 font-mono text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  categoryFilter === 'all'
                    ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                    : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#17191B] hover:border-[#17191B]'
                }`}
              >
                All ({fieldNotes.length})
              </button>
              {categories.map((cat) => {
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-3 py-2 font-mono text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                        : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#17191B] hover:border-[#17191B]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs text-[#656A67] tabular-nums">
              {visibleNotes.length} {visibleNotes.length === 1 ? 'note' : 'notes'}
            </span>
          </div>

          {visibleNotes.length === 0 ? (
            <div className="border-b border-[#DCDDD5] py-14 text-center">
              <p className="font-sans text-lg font-semibold text-[#17191B]">
                No field notes match “{categoryFilter}”.
              </p>
              <p className="mt-2 text-sm text-[#656A67]">
                This category filter currently has no entries. Reset to view all {fieldNotes.length} notes.
              </p>
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className="mt-5 inline-flex min-h-[44px] items-center border border-[#17191B] px-4 py-2 font-mono text-xs text-[#17191B] hover:border-[#485BFF] hover:text-[#485BFF] transition-colors cursor-pointer"
              >
                Show all notes
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#DCDDD5]">
              {visibleNotes.map((note) => {
                const minutes = estimateReadingMinutes(note.blocks);
                return (
                  <article key={note.slug} className="py-8 md:py-11">
                    <Link
                      to={`/notes/${note.slug}`}
                      className="group grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline"
                    >
                      <div className="md:col-span-3 space-y-1 font-mono text-xs text-[#656A67]">
                        <div className="flex items-center gap-2">
                          <span className="text-[#485BFF] font-medium">{note.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{note.dateLabel || note.statusNote}</span>
                        </div>
                        <div className="tabular-nums">{minutes} min read</div>
                      </div>

                      <div className="md:col-span-6">
                        <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#17191B] group-hover:text-[#485BFF] transition-colors">
                          {note.title}
                        </h2>
                        <p className="article-prose mt-3 text-base leading-[1.6] text-[#656A67]">
                          {note.summary}
                        </p>
                      </div>

                      <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
                        <span className="font-mono text-xs text-[#656A67]">
                          {note.category}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#656A67] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#485BFF]"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </EditorialContainer>
      </section>
    </>
  );
}
