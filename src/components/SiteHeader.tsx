import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { EditorialContainer } from './EditorialContainer';
import { MobileNavigation } from './MobileNavigation';

interface SiteHeaderProps {
  onOpenCommandMenu: () => void;
}

const NAV_ITEMS = [
  { label: 'Index', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Notes', to: '/notes' },
  { label: 'About', to: '/about' },
];

export function SiteHeader({ onOpenCommandMenu }: SiteHeaderProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-[background-color,border-color] duration-200 ${
          scrolled
            ? 'border-[#DCDDD5] bg-[#F7F7F2]/95'
            : 'border-transparent bg-[#F7F7F2]/90'
        }`}
      >
        <EditorialContainer>
          <div
            className={`flex items-center justify-between gap-8 transition-[padding] duration-200 ${
              scrolled ? 'py-3' : 'py-4 md:py-5'
            }`}
          >
            {/* Zone 1: Single-line typographic wordmark */}
            <Link
              to="/"
              className="font-sans text-sm font-semibold tracking-[-0.02em] text-[#17191B] transition-colors duration-150 hover:text-[#485BFF] whitespace-nowrap shrink-0"
            >
              {siteConfig.wordmark}
            </Link>

            {/* Zone 2: Desktop primary navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#17191B]'
                        : 'text-[#737775] hover:text-[#17191B]'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] transition-transform duration-200 origin-left ${
                        active
                          ? 'scale-x-100 bg-[#485BFF]'
                          : 'scale-x-0 bg-[#17191B]'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Single primary utility trigger (Command Jump on desktop / Menu on mobile) */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenCommandMenu}
                aria-label="Open command menu (Control or Command K)"
                className="hidden md:inline-flex items-center gap-2 border border-[#DCDDD5] bg-[#F7F7F2] px-3 py-1.5 font-mono text-xs text-[#737775] transition-colors duration-150 hover:border-[#17191B] hover:text-[#17191B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Jump</span>
                <kbd className="text-[10px] text-[#737775]">⌘K</kbd>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label="Open navigation menu"
                className="inline-flex md:hidden items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3 border border-[#DCDDD5] text-sm font-medium text-[#17191B] transition-colors hover:border-[#17191B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>Menu</span>
              </button>
            </div>
          </div>
        </EditorialContainer>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenCommandMenu={() => {
          setMobileOpen(false);
          onOpenCommandMenu();
        }}
        navItems={NAV_ITEMS}
      />
    </>
  );
}
