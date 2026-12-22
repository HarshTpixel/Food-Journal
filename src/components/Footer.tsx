import type { MouseEvent } from 'react';
import { BLOG_POSTS } from '../data/blogData';
import { CHEF_SPOTLIGHT, JOURNAL_ARTICLES, RECIPES, RESTAURANTS } from '../data/journalData';
import { OFFICIAL_EXTERNAL_LINKS } from '../data/externalLinks';
import { getContentPath } from '../lib/seo';
import { NAV_ORDER, PAGES, type PageId } from '../lib/router';

interface FooterProps {
  onOpenReservation: () => void;
  onNavigate: (page: PageId) => void;
  onNavigatePath?: (path: string) => void;
}

export function Footer({ onOpenReservation, onNavigate, onNavigatePath }: FooterProps) {
  const handlePathClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigatePath) return;
    e.preventDefault();
    onNavigatePath(path);
  };

  return (
    <footer className="bg-kado-obsidian text-kado-ivory border-t border-kado-ivory/12">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-kado-ivory/15">
          {/* Brand */}
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/logo.jpg"
                alt="The Food Journal monogram logo"
                width={48}
                height={48}
                className="w-12 h-12 rounded-sm object-cover shrink-0 border border-kado-amber/40"
              />
              <div className="flex flex-col">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="font-headline text-headline-md text-kado-ivory uppercase hover:text-kado-sand transition-colors w-fit leading-tight"
                >
                  THE FOOD JOURNAL
                </a>
                <span className="font-label text-label-sm text-kado-sand uppercase tracking-widest mt-0.5">
                  Food Magazine &amp; Restaurant Guide
                </span>
              </div>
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
              <a
                href="mailto:editorial@thefoodjournal.com"
                className="font-body text-body-sm text-kado-cream/85 hover:text-kado-ivory transition-colors w-fit"
              >
                editorial@thefoodjournal.com
              </a>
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

        {/* Complete Editorial Directory — connects every canonical page with crawlable internal links */}
        <nav
          aria-label="Editorial Directory"
          className="py-10 grid grid-cols-2 lg:grid-cols-4 gap-8 border-b border-kado-ivory/15"
        >
          <div className="flex flex-col gap-3">
            <span className="font-label text-[11px] uppercase tracking-[0.2em] text-kado-sand">
              Mumbai Restaurants
            </span>
            <ul className="flex flex-col gap-1.5">
              {RESTAURANTS.map((rest) => {
                const href = getContentPath(rest.id, 'restaurants');
                return (
                  <li key={rest.id}>
                    <a
                      href={href}
                      onClick={(e) => handlePathClick(e, href)}
                      className="font-body text-xs text-kado-cream/75 hover:text-kado-ivory transition-colors"
                    >
                      {rest.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-label text-[11px] uppercase tracking-[0.2em] text-kado-sand">
              Blog &amp; Field Notes
            </span>
            <ul className="flex flex-col gap-1.5">
              {BLOG_POSTS.map((post) => {
                const href = getContentPath(post.id, 'blog');
                return (
                  <li key={post.id}>
                    <a
                      href={href}
                      onClick={(e) => handlePathClick(e, href)}
                      className="font-body text-xs text-kado-cream/75 hover:text-kado-ivory transition-colors"
                    >
                      {post.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-label text-[11px] uppercase tracking-[0.2em] text-kado-sand">
              Stories &amp; Chef Profile
            </span>
            <ul className="flex flex-col gap-1.5">
              {JOURNAL_ARTICLES.map((art) => {
                const href = getContentPath(art.id, 'stories');
                return (
                  <li key={art.id}>
                    <a
                      href={href}
                      onClick={(e) => handlePathClick(e, href)}
                      className="font-body text-xs text-kado-cream/75 hover:text-kado-ivory transition-colors"
                    >
                      {art.title}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={getContentPath(CHEF_SPOTLIGHT.interview.id, 'stories')}
                  onClick={(e) =>
                    handlePathClick(e, getContentPath(CHEF_SPOTLIGHT.interview.id, 'stories'))
                  }
                  className="font-body text-xs text-kado-cream/75 hover:text-kado-ivory transition-colors"
                >
                  {CHEF_SPOTLIGHT.name}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-label text-[11px] uppercase tracking-[0.2em] text-kado-sand">
              Recipes &amp; References
            </span>
            <ul className="flex flex-col gap-1.5">
              {RECIPES.map((recipe) => {
                const href = getContentPath(recipe.id, 'stories');
                return (
                  <li key={recipe.id}>
                    <a
                      href={href}
                      onClick={(e) => handlePathClick(e, href)}
                      className="font-body text-xs text-kado-cream/75 hover:text-kado-ivory transition-colors"
                    >
                      {recipe.title}
                    </a>
                  </li>
                );
              })}
              <li className="pt-1">
                <a
                  href={OFFICIAL_EXTERNAL_LINKS.asias50Best}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs text-kado-sand/85 hover:text-kado-ivory transition-colors"
                >
                  Asia&apos;s 50 Best Restaurants ↗
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_EXTERNAL_LINKS.incredibleIndia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs text-kado-sand/85 hover:text-kado-ivory transition-colors"
                >
                  Incredible India Culinary Guide ↗
                </a>
              </li>
            </ul>
          </div>
        </nav>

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
