import { MENU_FAMILY_PAGES, PAGES, type PageId } from '../lib/router';

interface MenuSubNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function MenuSubNav({ activePage, onNavigate }: MenuSubNavProps) {
  return (
    <div className="bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
        <nav
          aria-label="Menus & Tasting Navigation"
          className="flex items-center gap-gutter-lg overflow-x-auto no-scrollbar py-3.5"
        >
          <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant whitespace-nowrap shrink-0">
            Menus &amp; Tastings
          </span>
          <span className="h-4 w-px bg-light-outline-variant shrink-0" aria-hidden="true" />
          <div className="flex items-center gap-gutter-lg shrink-0">
            {MENU_FAMILY_PAGES.map((pageId) => {
              const meta = PAGES[pageId];
              const isActive = activePage === pageId;
              return (
                <a
                  key={pageId}
                  href={meta.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(pageId);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 font-body text-body-sm whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-light-secondary font-bold'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {meta.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[14px] h-[2px] bg-light-secondary"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
