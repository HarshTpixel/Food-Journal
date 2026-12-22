import { useState, type MouseEvent } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_ORDER, PAGES, type PageId } from '../lib/router';
import type { ThemeMode } from '../lib/useTheme';

interface HeaderProps {
  onOpenReservation: () => void;
  onOpenSearch: () => void;
  scrollProgress?: number;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  onOpenReservation,
  onOpenSearch,
  scrollProgress = 0,
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 bg-light-surface/95 backdrop-blur-xs border-b border-light-outline-variant">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-4 flex items-center justify-between gap-gutter-md">
        {/* Masthead */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex flex-col shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
        >
          <span className="font-headline text-headline-sm tracking-wide text-light-primary uppercase leading-none whitespace-nowrap">
            THE FOOD JOURNAL
          </span>
          <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest mt-1 whitespace-nowrap">
            Mumbai Dining Guide
          </span>
        </a>

        {/* Clean 5-Link Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_ORDER.map((pageId) => {
            const meta = PAGES[pageId];
            const isActive = activePage === pageId;
            return (
              <a
                key={pageId}
                href={meta.href}
                onClick={(e) => handleLinkClick(e, pageId)}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link-editorial font-body text-body-md whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'is-active text-light-secondary font-bold'
                    : 'text-light-on-surface hover:text-light-secondary'
                }`}
              >
                {meta.label}
              </a>
            );
          })}
        </nav>

        {/* Search + Theme Switch + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search The Food Journal (Command K)"
            className="inline-flex items-center justify-center gap-2 h-10 px-2 text-light-primary hover:text-light-secondary transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="hidden xl:inline font-label text-[11px] uppercase tracking-[0.14em] text-light-on-surface-variant">
              Search ⌘K
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-2.5 border border-light-outline-variant text-light-primary hover:border-light-secondary hover:text-light-secondary transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline font-label text-[11px] uppercase tracking-[0.14em]">
              {isDark ? 'Light' : 'Dark'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-light-primary text-light-on-primary font-body text-label-md uppercase tracking-[0.16em] whitespace-nowrap shrink-0 hover:bg-light-secondary transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            Reserve a Table
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-light-primary hover:text-light-secondary transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full w-full bg-light-secondary origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
            {NAV_ORDER.map((pageId) => {
              const meta = PAGES[pageId];
              const isActive = activePage === pageId;
              return (
                <a
                  key={pageId}
                  href={meta.href}
                  onClick={(e) => handleLinkClick(e, pageId)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-body text-body-lg py-2 border-b border-light-outline-variant ${
                    isActive ? 'font-bold text-light-secondary' : 'text-light-on-surface'
                  }`}
                >
                  {meta.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              className="mt-gutter-md inline-flex items-center justify-center gap-2 px-gutter-lg py-3 border border-light-outline-variant bg-light-surface text-light-primary rounded-sm font-body text-label-lg uppercase tracking-widest hover:border-light-secondary transition-colors cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{isDark ? 'Light Theme' : 'Dark Theme'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSearch();
              }}
              className="mt-gutter-xs inline-flex items-center justify-center gap-2 px-gutter-lg py-3 border border-light-outline-variant bg-light-surface text-light-primary rounded-sm font-body text-label-lg uppercase tracking-widest hover:border-light-secondary transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Quick Search</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-lg py-3 bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest hover:bg-light-secondary hover:text-light-on-secondary transition-colors cursor-pointer"
            >
              Reserve a Table
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
