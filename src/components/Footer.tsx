import { NAV_ORDER, PAGES, type PageId } from '../lib/router';

interface FooterProps {
  onOpenReservation: () => void;
  onNavigate: (page: PageId) => void;
}

export function Footer({ onOpenReservation, onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-primary-container">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-on-primary-container/25">
          {/* Brand */}
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex flex-col">
              <span className="font-headline text-headline-md text-light-on-primary uppercase">
                THE FOOD JOURNAL
              </span>
              <span className="font-label text-label-sm text-light-secondary-container uppercase tracking-widest mt-1">
                Food Magazine &amp; Restaurant Guide
              </span>
            </div>
            <p className="font-body text-body-md text-light-inverse-on-surface max-w-sm leading-relaxed">
              An international food magazine and vetted dining guide celebrating culinary craft, thoughtful hospitality, and stories from the pass.
            </p>
          </div>

          {/* Pages */}
          <div className="md:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary-container">
              Sections
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              {NAV_ORDER.map((pageId) => (
                <li key={pageId}>
                  <a
                    href={PAGES[pageId].href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(pageId);
                    }}
                    className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors"
                  >
                    {PAGES[pageId].label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Desk */}
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary-container">
              Editorial Desk
            </span>
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-sm text-light-inverse-on-surface">
                editorial@thefoodjournal.com
              </p>
              <p className="font-body text-body-sm text-light-inverse-on-surface tabular-nums">
                +44 20 7946 0821
              </p>
              <p className="font-body text-body-sm text-light-inverse-on-surface">
                Mumbai · London · Milan
              </p>
              <button
                type="button"
                onClick={onOpenReservation}
                className="mt-2 self-start font-label text-label-sm uppercase tracking-widest text-light-secondary-container border-b border-light-secondary-container/50 pb-0.5 hover:text-light-on-primary hover:border-light-on-primary transition-colors cursor-pointer"
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-label text-label-sm text-light-inverse-on-surface">
            © 2026 The Food Journal. All rights reserved.
          </p>
          <span className="font-label text-label-sm text-light-on-primary-container uppercase tracking-widest">
            Mumbai Dining Edition
          </span>
        </div>
      </div>
    </footer>
  );
}
