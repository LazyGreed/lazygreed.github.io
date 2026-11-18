import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { projects } from '../data/projects';
import { fieldNotes } from '../data/notes';
import { searchCommandItems } from '../lib/portfolioLogic';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandMenu({ isOpen, onClose }: CommandMenuProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => searchCommandItems(query, projects, fieldNotes),
    [query],
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
        );
      } else if (e.key === 'Enter' && results[selectedIndex]) {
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
          <Search className="h-4 w-4 text-[#737775] shrink-0" aria-hidden="true" />
          <label htmlFor="command-menu-input" className="sr-only">
            Search pages, projects, and field notes
          </label>
          <input
            ref={inputRef}
            id="command-menu-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, project, or field note..."
            className="w-full bg-transparent text-sm text-[#17191B] placeholder:text-[#737775] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="inline-flex h-8 w-8 items-center justify-center text-[#737775] hover:text-[#17191B] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#DCDDD5]">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-[#737775]">
              No matching pages, projects, or notes for “{query}”.
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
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
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#485BFF]">
                        {item.group}
                      </span>
                      <span className="text-sm font-medium text-[#17191B] truncate">
                        {item.label}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#737775] truncate">
                      {item.meta}
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      active ? 'translate-x-0.5 text-[#485BFF]' : 'text-[#737775]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#DCDDD5] px-4 py-2 font-mono text-[11px] text-[#737775]">
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
          <span className="tabular-nums">{results.length} entries</span>
        </div>
      </div>
    </div>
  );
}
