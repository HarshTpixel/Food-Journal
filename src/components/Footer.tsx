interface FooterProps {
  onOpenReservation: () => void;
}

export function Footer({ onOpenReservation }: FooterProps) {
  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-primary-container">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-on-primary-container/30">
          {/* Brand Identity */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex flex-col">
              <span className="font-headline text-headline-md text-light-on-primary uppercase">
                THE FOOD JOURNAL
              </span>
              <span className="font-label text-label-sm text-light-secondary-container uppercase tracking-widest">
                Discover. Taste. Experience.
              </span>
            </div>
            <p className="font-body text-body-md text-light-inverse-on-surface max-w-sm">
              An international luxury food publication and restaurant discovery platform celebrating culinary craft, culture, and hospitality.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#home"
                aria-label="Instagram"
                className="text-light-inverse-on-surface hover:text-light-secondary-container transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#home"
                aria-label="Pinterest"
                className="text-light-inverse-on-surface hover:text-light-secondary-container transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.88 3.14-4.59 0-2.4-1.72-4.08-4.18-4.08-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.27-.59-2.06-2.45-2.06-3.94 0-3.21 2.33-6.16 6.72-6.16 3.53 0 6.27 2.51 6.27 5.87 0 3.5-2.21 6.32-5.27 6.32-1.03 0-2-.53-2.33-1.16l-.63 2.41c-.23.88-.85 1.98-1.26 2.65.95.29 1.96.45 3.01.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </a>
              <a
                href="#home"
                aria-label="Facebook"
                className="text-light-inverse-on-surface hover:text-light-secondary-container transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.95c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.42-3.9 4.02V11H7.7v3h2.66v8h3.14z" />
                </svg>
              </a>
              <a
                href="#home"
                aria-label="YouTube"
                className="text-light-inverse-on-surface hover:text-light-secondary-container transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.91 2 12 2 12s0 3.09.42 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 15.09 22 12 22 12s0-3.09-.42-4.81zM10 15V9l5.2 3L10 15z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary-container">
              Quick Links
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              <li>
                <a href="#home" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#restaurants" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  Restaurants
                </a>
              </li>
              <li>
                <a href="#tasting-belt" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  Tasting Belt
                </a>
              </li>
              <li>
                <a href="#chef-stories" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  Chef Stories
                </a>
              </li>
              <li>
                <a href="#journal" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  Food Journal
                </a>
              </li>
              <li>
                <a href="#recipes" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  Recipes
                </a>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary-container">
              Explore
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              <li>
                <a href="#flavours" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  A World of Flavours
                </a>
              </li>
              <li>
                <a href="#experiences" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  Fine Dining &amp; Rooftops
                </a>
              </li>
              <li>
                <a href="#experiences" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  Street Food &amp; Hidden Gems
                </a>
              </li>
              <li>
                <a href="#about" className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="font-body text-body-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors text-left cursor-pointer"
                >
                  Reserve a Table
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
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
                London · New Delhi · Milan
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-label text-label-sm text-light-inverse-on-surface">
            © 2026 The Food Journal. All rights reserved.
          </p>
          <div className="flex items-center gap-gutter-lg">
            <a href="#home" className="font-label text-label-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#home" className="font-label text-label-sm text-light-inverse-on-surface hover:text-light-on-primary transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
