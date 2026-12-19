import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { isMenuFamilyPage, type PageId } from '../lib/router';

interface HeaderProps {
  onOpenReservation: () => void;
  scrollProgress?: number;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { href: string; id: PageId; label: string }[] = [
  { href: '#/home', id: 'home', label: 'Home' },
  { href: '#/restaurants', id: 'restaurants', label: 'Restaurants' },
  { href: '#/menus', id: 'menus', label: 'Menus' },
  { href: '#/chef-stories', id: 'chef-stories', label: 'Chef Stories' },
  { href: '#/journal', id: 'journal', label: 'Food Journal' },
  { href: '#/recipes', id: 'recipes', label: 'Recipes' },
  { href: '#/experiences', id: 'experiences', label: 'Experiences' },
  { href: '#/about', id: 'about', label: 'About Us' },
];

export function Header({
  onOpenReservation,
  scrollProgress = 0,
  activePage,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLinkActive = (id: PageId) => {
    if (id === 'menus') return isMenuFamilyPage(activePage);
    return activePage === id;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 bg-light-surface/95 backdrop-blur-xs border-b border-light-outline-variant">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        {/* Brand Identity */}
        <a
          href="#/home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex flex-col shrink-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
        >
          <span className="font-headline text-headline-sm tracking-wide text-light-primary uppercase leading-none whitespace-nowrap">
            THE FOOD JOURNAL
          </span>
          <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest mt-1 whitespace-nowrap">
            Discover. Taste. Experience.
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => {
            const isActive = isLinkActive(link.id);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link-editorial font-body text-body-sm whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'is-active text-light-secondary font-bold'
                    : 'text-light-on-surface hover:text-light-secondary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Primary Header CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 bg-light-primary text-light-on-primary rounded-sm border border-light-primary uppercase tracking-widest whitespace-nowrap shrink-0 hover:bg-light-secondary hover:border-light-secondary transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            <span className="font-body text-label-lg">Reserve a Table</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Live Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full bg-light-secondary origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => {
              const isActive = isLinkActive(link.id);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-body text-body-md py-1 border-b border-light-outline-variant ${
                    isActive ? 'font-bold text-light-secondary' : 'text-light-on-surface'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-3 bg-light-primary text-light-on-primary rounded-sm uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <span className="font-body text-label-lg">Reserve a Table</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
