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
      className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-20 md:py-28"
    >
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        <span className="font-label text-label-sm uppercase tracking-[0.24em] text-light-secondary">
          Error 404 · Page Not Found
        </span>

        <h1
          id="not-found-title"
          className="font-headline text-[46px] leading-[1.05] md:text-[68px] md:leading-[1.02] text-light-primary text-balance"
        >
          This Table Isn&apos;t <em className="font-normal text-light-secondary">Set Yet.</em>
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl leading-[1.75] text-pretty">
          We couldn&apos;t find{' '}
          <span className="font-label text-body-sm text-light-secondary border-b border-light-secondary/40 pb-0.5 break-all">
            {missingPath}
          </span>
          . The page may have moved or been typed slightly differently—let&apos;s bring you back to our dining guide, recipes, or latest stories.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-3">
          <a
            href="/"
            onClick={(e) => handleLink(e, 'home')}
            className="inline-flex items-center gap-2 px-7 py-4 bg-light-primary text-light-on-primary font-body text-label-lg uppercase tracking-[0.18em] hover:bg-light-secondary transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 font-body text-label-lg uppercase tracking-[0.16em] text-light-primary border-b border-light-primary/45 pb-1 hover:text-light-secondary hover:border-light-secondary transition-colors duration-200 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Search the Journal</span>
          </button>
        </div>
      </div>

      {/* Open Hairline Directory Ledger */}
      <nav
        aria-label="Main sections directory"
        className="max-w-4xl mx-auto mt-20 divide-y divide-light-outline-variant border-y border-light-outline-variant"
      >
        {NAV_ORDER.map((pageId, idx) => {
          const meta = PAGES[pageId];
          return (
            <a
              key={pageId}
              href={meta.href}
              onClick={(e) => handleLink(e, pageId)}
              className="editorial-row-link group flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 py-5 hover:bg-light-surface-container-low/65 hover:pl-3 pr-2"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-label text-label-sm text-light-secondary tabular-nums w-6 shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-headline text-2xl md:text-3xl text-light-primary group-hover:text-light-secondary transition-colors">
                  {meta.label}
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-5 pl-11 sm:pl-0">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {meta.summary}
                </span>
                <ArrowRight
                  className="w-4 h-4 text-light-secondary transition-transform duration-200 group-hover:translate-x-1.5 shrink-0"
                  aria-hidden="true"
                />
              </div>
            </a>
          );
        })}
      </nav>
    </section>
  );
}
