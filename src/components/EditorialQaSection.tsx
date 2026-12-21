import type { MouseEvent } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { OFFICIAL_EXTERNAL_LINKS } from '../data/externalLinks';
import type { PageId } from '../lib/router';

interface EditorialQaSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenRestaurantById: (id: string) => void;
  onOpenRecipeById: (id: string) => void;
  onOpenArticleById: (id: string) => void;
}

const INTERNAL_LINK_CLASS =
  'text-light-secondary font-medium border-b border-light-secondary/45 hover:text-light-primary hover:border-light-primary transition-colors cursor-pointer';

const OUTBOUND_LINK_CLASS =
  'text-light-primary font-medium border-b border-light-primary/35 hover:text-light-secondary hover:border-light-secondary transition-colors inline-flex items-center gap-1';

export function EditorialQaSection({
  onNavigate,
  onOpenRestaurantById,
  onOpenRecipeById,
  onOpenArticleById,
}: EditorialQaSectionProps) {
  const handleInternal = (e: MouseEvent<HTMLAnchorElement>, action: () => void) => {
    e.preventDefault();
    action();
  };

  return (
    <section
      aria-labelledby="editorial-qa-heading"
      className="bg-light-surface-container-low py-20 md:py-28"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Intro Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="w-8 h-px bg-light-secondary" />
              <span
                id="editorial-qa-heading"
                className="font-label text-label-sm uppercase tracking-[0.22em] text-light-secondary"
              >
                Reader Q&amp;A
              </span>
            </div>
            <p className="font-headline text-3xl md:text-4xl text-light-primary leading-[1.14]">
              Mumbai Restaurants &amp; <em className="font-normal text-light-secondary">Indian Recipes</em>
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              Straight answers to our most searched questions—linking directly to in-depth guides across The Food Journal and trusted official websites.
            </p>
            <a
              href="/restaurants"
              onClick={(e) => handleInternal(e, () => onNavigate('restaurants'))}
              className="group self-start mt-2 inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-[0.18em] text-light-primary border-b border-light-primary/45 pb-1 hover:text-light-secondary hover:border-light-secondary transition-colors"
            >
              <span>Browse Mumbai dining guide</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Open Vertical Editorial Q&A Ledger */}
          <div className="lg:col-span-8 divide-y divide-light-outline-variant/85 border-t border-light-outline-variant/85">
            {/* Q1 — Keyword: Mumbai restaurants */}
            <article className="py-9 md:py-11 flex flex-col sm:flex-row gap-4 sm:gap-8">
              <span className="font-headline text-3xl text-light-secondary/85 [font-variant-numeric:lining-nums_tabular-nums] shrink-0 leading-none pt-1">
                01
              </span>
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase tracking-[0.2em] text-light-on-surface-variant">
                  Mumbai Restaurants
                </span>
                <h2 className="font-headline text-headline-sm md:text-[30px] md:leading-[1.2] text-light-primary">
                  Where Can You Find the Best Mumbai Restaurants?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-[1.8]">
                  The strongest concentration of vetted Mumbai restaurants sits across South Mumbai and Lower Parel—from{' '}
                  <a
                    href="/masque"
                    onClick={(e) => handleInternal(e, () => onOpenRestaurantById('masque-mumbai'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    Masque&apos;s ten-course tasting menu
                  </a>{' '}
                  in Mahalaxmi and{' '}
                  <a
                    href="/wasabi"
                    onClick={(e) => handleInternal(e, () => onOpenRestaurantById('wasabi-by-morimoto'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    Wasabi by Morimoto omakase
                  </a>{' '}
                  inside The Taj Mahal Palace to farm-to-table plates at{' '}
                  <a
                    href="/the-table"
                    onClick={(e) => handleInternal(e, () => onOpenRestaurantById('the-table-colaba'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    The Table in Colaba
                  </a>
                  . Compare neighborhoods on our{' '}
                  <a
                    href="/restaurants"
                    onClick={(e) => handleInternal(e, () => onNavigate('restaurants'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    interactive Mumbai restaurant map
                  </a>{' '}
                  or view regional rankings on{' '}
                  <a
                    href={OFFICIAL_EXTERNAL_LINKS.asias50Best}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={OUTBOUND_LINK_CLASS}
                  >
                    Asia&apos;s 50 Best Restaurants
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="sr-only"> (opens external website)</span>
                  </a>
                  .
                </p>
              </div>
            </article>

            {/* Q2 — Keyword: Mumbai restaurants */}
            <article className="py-9 md:py-11 flex flex-col sm:flex-row gap-4 sm:gap-8">
              <span className="font-headline text-3xl text-light-secondary/85 [font-variant-numeric:lining-nums_tabular-nums] shrink-0 leading-none pt-1">
                02
              </span>
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase tracking-[0.2em] text-light-on-surface-variant">
                  Mumbai Restaurants
                </span>
                <h2 className="font-headline text-headline-sm md:text-[30px] md:leading-[1.2] text-light-primary">
                  Which Mumbai Restaurants Offer the Best Value Under ₹3,500?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-[1.8]">
                  For standout Mumbai restaurants under ₹3,500 for two, book sizzling{' '}
                  <a
                    href="/trishna"
                    onClick={(e) => handleInternal(e, () => onOpenRestaurantById('trishna-kala-ghoda'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    Butter Pepper Garlic Crab at Trishna
                  </a>{' '}
                  in Kala Ghoda, century-old{' '}
                  <a
                    href="/britannia"
                    onClick={(e) => handleInternal(e, () => onOpenRestaurantById('britannia-and-co'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    Parsi Berry Pulao at Britannia &amp; Co.
                  </a>{' '}
                  in Ballard Estate, or lively regional plates at{' '}
                  <a
                    href="/bombay-canteen"
                    onClick={(e) => handleInternal(e, () => onOpenRestaurantById('the-bombay-canteen'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    The Bombay Canteen
                  </a>{' '}
                  (see their reservations on the{' '}
                  <a
                    href={OFFICIAL_EXTERNAL_LINKS.bombayCanteen}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={OUTBOUND_LINK_CLASS}
                  >
                    Bombay Canteen official site
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="sr-only"> (opens external website)</span>
                  </a>
                  ). For broader culinary travel planning across India, browse{' '}
                  <a
                    href={OFFICIAL_EXTERNAL_LINKS.incredibleIndia}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={OUTBOUND_LINK_CLASS}
                  >
                    Incredible India&apos;s official portal
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="sr-only"> (opens external website)</span>
                  </a>
                  .
                </p>
              </div>
            </article>

            {/* Q3 — Keyword: Indian recipes */}
            <article className="py-9 md:py-11 flex flex-col sm:flex-row gap-4 sm:gap-8">
              <span className="font-headline text-3xl text-light-secondary/85 [font-variant-numeric:lining-nums_tabular-nums] shrink-0 leading-none pt-1">
                03
              </span>
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase tracking-[0.2em] text-light-on-surface-variant">
                  Indian Recipes
                </span>
                <h2 className="font-headline text-headline-sm md:text-[30px] md:leading-[1.2] text-light-primary">
                  How Do You Cook Authentic Indian Recipes at Home?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-[1.8]">
                  Memorable Indian recipes rely on gently roasting whole spices, cooking aromatics until fragrant, and balancing acidity at the finish. Begin with our{' '}
                  <a
                    href="/butter-chicken"
                    onClick={(e) => handleInternal(e, () => onOpenRecipeById('authentic-butter-chicken'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    authentic Indian butter chicken recipe
                  </a>
                  , try our{' '}
                  <a
                    href="/mushroom-risotto"
                    onClick={(e) => handleInternal(e, () => onOpenRecipeById('creamy-mushroom-risotto'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    creamy wild mushroom risotto guide
                  </a>{' '}
                  for technique cross-training, or browse every test-kitchen method in our{' '}
                  <a
                    href="/stories"
                    onClick={(e) => handleInternal(e, () => onNavigate('stories'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    stories and recipes collection
                  </a>
                  .
                </p>
              </div>
            </article>

            {/* Q4 — Keyword: Indian recipes */}
            <article className="pt-9 md:pt-11 flex flex-col sm:flex-row gap-4 sm:gap-8">
              <span className="font-headline text-3xl text-light-secondary/85 [font-variant-numeric:lining-nums_tabular-nums] shrink-0 leading-none pt-1">
                04
              </span>
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase tracking-[0.2em] text-light-on-surface-variant">
                  Indian Recipes
                </span>
                <h2 className="font-headline text-headline-sm md:text-[30px] md:leading-[1.2] text-light-primary">
                  What Essential Spices Improve Indian Recipes Immediately?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-[1.8]">
                  Whole green cardamom, Kashmiri red chilli, Tellicherry black pepper, dried kokum, and crushed kasuri methi transform everyday Indian recipes in seconds. Step inside{' '}
                  <a
                    href="/spice-market"
                    onClick={(e) => handleInternal(e, () => onOpenArticleById('blog-morning-spice-markets'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    Khari Baoli spice market at dawn
                  </a>{' '}
                  and read{' '}
                  <a
                    href="/street-food"
                    onClick={(e) => handleInternal(e, () => onOpenArticleById('indias-street-food-diaries'))}
                    className={INTERNAL_LINK_CLASS}
                  >
                    India&apos;s spice and street diaries
                  </a>
                  . You can also explore regional spice origins and quality standards on the{' '}
                  <a
                    href={OFFICIAL_EXTERNAL_LINKS.spicesBoardIndia}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={OUTBOUND_LINK_CLASS}
                  >
                    Spices Board India website
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="sr-only"> (opens external website)</span>
                  </a>
                  .
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
