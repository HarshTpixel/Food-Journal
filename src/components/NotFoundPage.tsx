import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { NAV_ORDER, PAGES, type PageId } from '../lib/router';

interface NotFoundPageProps {
  missingPath: string;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
}

export function NotFoundPage({
  missingPath,
  onNavigate,
  onOpenSearch,
}: NotFoundPageProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <section
      aria-labelledby="not-found-title"
      className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-16 md:py-24 border-b border-light-outline-variant"
    >
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        <span className="font-label text-label-md uppercase tracking-[0.22em] text-light-secondary">
          Error 404 · Page Not Found
        </span>

        <h1
          id="not-found-title"
          className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary text-balance"
        >
          This Table Isn&apos;t Set Yet.
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl leading-relaxed text-pretty">
          We couldn&apos;t find{' '}
          <span className="font-label text-body-sm text-light-primary bg-light-surface-container px-2 py-0.5 rounded-sm border border-light-outline-variant break-all">
            {missingPath}
          </span>
          . The page may have moved or been typed slightly differently—let&apos;s bring you back to our dining guide, recipes, or latest stories.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="/"
            onClick={(e) => handleLink(e, 'home')}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-light-primary text-light-on-primary rounded-sm border border-light-primary font-body text-label-lg uppercase tracking-widest hover:bg-light-secondary hover:border-light-secondary transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-light-surface-container-lowest text-light-primary rounded-sm border border-light-outline font-body text-label-lg uppercase tracking-widest hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-200 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Search the Journal</span>
          </button>
        </div>
      </div>

      {/* Main Pages Directory */}
      <nav
        aria-label="Main sections directory"
        className="max-w-4xl mx-auto mt-14 pt-10 border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {NAV_ORDER.map((pageId) => {
          const meta = PAGES[pageId];
          return (
            <a
              key={pageId}
              href={meta.href}
              onClick={(e) => handleLink(e, pageId)}
              className="group p-5 bg-light-surface-container-low border border-light-outline-variant rounded-sm flex flex-col justify-between gap-3 hover:border-light-secondary transition-colors duration-200"
            >
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  {meta.kicker}
                </span>
                <span className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors">
                  {meta.label}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {meta.summary}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-light-secondary">
                <span>Visit {meta.label}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          );
        })}
      </nav>
    </section>
  );
}
