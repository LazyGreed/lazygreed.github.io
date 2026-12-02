import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCommandMenu: () => void;
  navItems: { label: string; to: string }[];
}

export function MobileNavigation({
  isOpen,
  onClose,
  onOpenCommandMenu,
  navItems,
}: MobileNavigationProps) {
  const location = useLocation();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
        if (event.shiftKey) {
          if (currentIndex <= 0) {
            event.preventDefault();
            last.focus();
          }
        } else if (currentIndex === -1 || currentIndex === focusable.length - 1) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <div
      ref={dialogRef}
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col bg-[#F7F7F2] px-5 py-4 md:hidden"
    >
      <div className="flex items-center justify-between border-b border-[#DCDDD5] pb-4">
        <span className="font-sans text-sm font-semibold tracking-[-0.02em] text-[#17191B]">
          {siteConfig.wordmark}
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-[#DCDDD5] px-3 text-sm font-medium text-[#17191B] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      <nav aria-label="Mobile navigation" className="mt-8 flex flex-col divide-y divide-[#DCDDD5]">
        {navItems.map((item, idx) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              aria-current={active ? 'page' : undefined}
              className="flex min-h-[56px] items-center justify-between py-4"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#656A67]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span
                  className={`font-sans text-3xl font-semibold tracking-[-0.03em] ${
                    active ? 'text-[#485BFF]' : 'text-[#17191B]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
              <ArrowUpRight
                className={`h-5 w-5 ${active ? 'text-[#485BFF]' : 'text-[#656A67]'}`}
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </nav>

      <div className="mt-8">
        <button
          type="button"
          onClick={onOpenCommandMenu}
          className="flex min-h-[48px] w-full items-center justify-between border border-[#DCDDD5] px-4 py-3 font-mono text-xs text-[#17191B] cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <Search className="h-4 w-4 text-[#656A67]" aria-hidden="true" />
            <span>Search index, projects & notes</span>
          </span>
          <span className="text-[#656A67]">Jump</span>
        </button>
      </div>

      <div className="mt-auto border-t border-[#DCDDD5] pt-4 font-mono text-xs text-[#656A67]">
        {siteConfig.role}
      </div>
    </div>
  );
}
