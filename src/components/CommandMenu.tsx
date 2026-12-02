import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { projects } from '../data/projects';
import { fieldNotes } from '../data/notes';
import { getCommandScrollTop, searchCommandItems } from '../lib/portfolioLogic';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandMenu({ isOpen, onClose }: CommandMenuProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const activeOptionRef = useRef<HTMLButtonElement>(null);

  const results = useMemo(
    () => searchCommandItems(query, projects, fieldNotes),
    [query],
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const frame = requestAnimationFrame(() => inputRef.current?.focus());
      return () => {
        cancelAnimationFrame(frame);
        previousFocus?.focus({ preventScroll: true });
      };
    }
  }, [isOpen]);

  const activeResult = results[selectedIndex];

  // Keep DOM focus on the editable combobox while scrolling only its result list.
  useLayoutEffect(() => {
    if (!isOpen) return;
    const list = resultsRef.current;
    const option = activeOptionRef.current;
    if (!list || !option) return;
    const listRect = list.getBoundingClientRect();
    const optionRect = option.getBoundingClientRect();
    const viewportTop = listRect.top + list.clientTop;
    const nextTop = getCommandScrollTop(list.scrollTop, list.clientHeight,
      optionRect.top - viewportTop + list.scrollTop,
      optionRect.bottom - viewportTop + list.scrollTop);
    if (nextTop !== list.scrollTop) list.scrollTop = nextTop;
  }, [isOpen, query, selectedIndex, activeResult?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey) {
          if (currentIndex <= 0) {
            e.preventDefault();
            last.focus();
          }
        } else if (currentIndex === -1 || currentIndex === focusable.length - 1) {
          e.preventDefault();
          first.focus();
        }
      } else if (e.key === 'ArrowDown' && e.target === inputRef.current) {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp' && e.target === inputRef.current) {
        e.preventDefault();
        setSelectedIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
        );
      } else if (e.key === 'Enter' && e.target === inputRef.current && results[selectedIndex]) {
        e.preventDefault();
        navigate(results[selectedIndex].path);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, results, selectedIndex, navigate, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Command navigation menu"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#17191B]/35 px-4 pt-[12vh]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl border border-[#17191B] bg-[#F7F7F2]">
        <div className="flex items-center gap-3 border-b border-[#DCDDD5] px-4 py-3">
          <Search className="h-4 w-4 text-[#656A67] shrink-0" aria-hidden="true" />
          <label htmlFor="command-menu-input" className="sr-only">
            Search pages, projects, and field notes
          </label>
          <input
            ref={inputRef}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={true}
            aria-controls="command-menu-results"
            aria-activedescendant={activeResult ? `command-option-${activeResult.id}` : undefined}
            autoComplete="off"
            id="command-menu-input"
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
            placeholder="Jump to page, project, or field note..."
            className="w-full bg-transparent text-sm text-[#17191B] placeholder:text-[#656A67] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#485BFF]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#656A67] hover:text-[#17191B] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div ref={resultsRef} id="command-menu-results" role="listbox" aria-label="Search results" className="max-h-[55vh] overflow-y-auto overscroll-contain divide-y divide-[#DCDDD5]">
          {results.length === 0 ? (
            <div role="status" className="px-4 py-8 text-center font-mono text-xs text-[#656A67]">
              No matching pages, projects, or notes for “{query}”.
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  id={`command-option-${item.id}`}
                  ref={active ? activeOptionRef : undefined}
                  role="option"
                  aria-selected={active}
                  tabIndex={-1}
                  type="button"
                  onMouseMove={() => setSelectedIndex(idx)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    navigate(item.path);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors cursor-pointer ${
                    active ? 'bg-[#EFEFE8]' : 'bg-[#F7F7F2]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#3548D5]">
                        {item.group}
                      </span>
                      <span className="text-sm font-medium text-[#17191B] truncate">
                        {item.label}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#656A67] truncate">
                      {item.meta}
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      active ? 'translate-x-0.5 text-[#485BFF]' : 'text-[#656A67]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#DCDDD5] px-4 py-2 font-mono text-xs text-[#656A67]">
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
          <span className="tabular-nums">{results.length} entries</span>
        </div>
      </div>
    </div>
  );
}
