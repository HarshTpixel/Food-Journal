import { NAV_ORDER, PAGES, type PageId } from '../lib/router';

interface FooterProps {
  onOpenReservation: () => void;
  onNavigate: (page: PageId) => void;
}

export function Footer({ onOpenReservation, onNavigate }: FooterProps) {
  return (
    <footer className="bg-kado-obsidian text-kado-ivory border-t border-kado-ivory/12">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-kado-ivory/15">
          {/* Brand */}
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex flex-col">
              <span className="font-headline text-headline-md text-kado-ivory uppercase">
                THE FOOD JOURNAL
              </span>
              <span className="font-label text-label-sm text-kado-sand uppercase tracking-widest mt-1">
                Food Magazine &amp; Restaurant Guide
              </span>
            </div>
            <p className="font-body text-body-md text-kado-cream/85 max-w-sm leading-relaxed">
              An international food magazine and vetted dining guide celebrating culinary craft, thoughtful hospitality, and stories from the pass.
            </p>
          </div>

          {/* Pages */}
          <div className="md:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-kado-sand">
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
                    className="font-body text-body-sm text-kado-cream/85 hover:text-kado-ivory transition-colors"
                  >
                    {PAGES[pageId].label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Desk */}
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-kado-sand">
              Editorial Desk
            </span>
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-sm text-kado-cream/85">
                editorial@thefoodjournal.com
              </p>
              <p className="font-body text-body-sm text-kado-cream/85 tabular-nums">
                +44 20 7946 0821
              </p>
              <p className="font-body text-body-sm text-kado-cream/85">
                Mumbai · London · Milan
              </p>
              <button
                type="button"
                onClick={onOpenReservation}
                className="mt-2 self-start font-label text-label-sm uppercase tracking-widest text-kado-sand border-b border-kado-sand/50 pb-0.5 hover:text-kado-ivory hover:border-kado-ivory transition-colors cursor-pointer"
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-label text-label-sm text-kado-cream/80">
            © 2026 The Food Journal. All rights reserved.
          </p>
          <span className="font-label text-label-sm text-kado-stone uppercase tracking-widest">
            Mumbai Dining Edition
          </span>
        </div>
      </div>
    </footer>
  );
}
