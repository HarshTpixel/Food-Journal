import type { MouseEvent } from 'react';
import { ExternalLink } from 'lucide-react';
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
      className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section border-b border-light-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-gutter-lg border-b border-light-outline-variant mb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <span
            id="editorial-qa-heading"
            className="font-label text-label-md uppercase tracking-[0.2em] text-light-secondary"
          >
            Reader Q&amp;A · Mumbai Restaurants &amp; Indian Recipes
          </span>
          <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
            Straight answers to our most searched questions—linking directly to in-depth guides across The Food Journal and trusted official websites.
          </p>
        </div>

        <a
          href="/restaurants"
          onClick={(e) => handleInternal(e, () => onNavigate('restaurants'))}
          className="self-start md:self-auto font-label text-label-sm uppercase tracking-widest text-light-secondary border-b border-light-secondary pb-0.5 hover:text-light-primary hover:border-light-primary transition-colors shrink-0"
        >
          Browse Mumbai dining guide
        </a>
      </div>

      {/* 2-Column Editorial Q&A Grid — Keyword-rich H2 questions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {/* Q1 — Keyword: Mumbai restaurants */}
        <article className="pb-8 border-b border-light-outline-variant flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
            01 · Mumbai Restaurants
          </span>
          <h2 className="font-headline text-headline-sm md:text-headline-md text-light-primary leading-snug">
            Where Can You Find the Best Mumbai Restaurants?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
            The strongest concentration of vetted Mumbai restaurants sits across South Mumbai and Lower Parel—from{' '}
            <a
              href="/masque-mumbai"
              onClick={(e) => handleInternal(e, () => onOpenRestaurantById('masque-mumbai'))}
              className={INTERNAL_LINK_CLASS}
            >
              Masque&apos;s ten-course tasting menu
            </a>{' '}
            in Mahalaxmi and{' '}
            <a
              href="/wasabi-by-morimoto"
              onClick={(e) => handleInternal(e, () => onOpenRestaurantById('wasabi-by-morimoto'))}
              className={INTERNAL_LINK_CLASS}
            >
              Wasabi by Morimoto omakase
            </a>{' '}
            inside The Taj Mahal Palace to farm-to-table plates at{' '}
            <a
              href="/the-table-colaba"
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
        </article>

        {/* Q2 — Keyword: Mumbai restaurants */}
        <article className="pb-8 border-b border-light-outline-variant flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
            02 · Mumbai Restaurants
          </span>
          <h2 className="font-headline text-headline-sm md:text-headline-md text-light-primary leading-snug">
            Which Mumbai Restaurants Offer the Best Value Under ₹3,500?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
            For standout Mumbai restaurants under ₹3,500 for two, book sizzling{' '}
            <a
              href="/trishna-mumbai"
              onClick={(e) => handleInternal(e, () => onOpenRestaurantById('trishna-kala-ghoda'))}
              className={INTERNAL_LINK_CLASS}
            >
              Butter Pepper Garlic Crab at Trishna
            </a>{' '}
            in Kala Ghoda, century-old{' '}
            <a
              href="/britannia-and-co"
              onClick={(e) => handleInternal(e, () => onOpenRestaurantById('britannia-and-co'))}
              className={INTERNAL_LINK_CLASS}
            >
              Parsi Berry Pulao at Britannia &amp; Co.
            </a>{' '}
            in Ballard Estate, or lively regional plates at{' '}
            <a
              href="/bombay-canteen-mumbai"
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
        </article>

        {/* Q3 — Keyword: Indian recipes */}
        <article className="pb-8 border-b border-light-outline-variant md:border-b-0 md:pb-0 flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
            03 · Indian Recipes
          </span>
          <h2 className="font-headline text-headline-sm md:text-headline-md text-light-primary leading-snug">
            How Do You Cook Authentic Indian Recipes at Home?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
            Memorable Indian recipes rely on gently roasting whole spices, cooking aromatics until fragrant, and balancing acidity at the finish. Begin with our{' '}
            <a
              href="/butter-chicken-recipe"
              onClick={(e) => handleInternal(e, () => onOpenRecipeById('authentic-butter-chicken'))}
              className={INTERNAL_LINK_CLASS}
            >
              authentic Indian butter chicken recipe
            </a>
            , try our{' '}
            <a
              href="/creamy-mushroom-risotto"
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
        </article>

        {/* Q4 — Keyword: Indian recipes */}
        <article className="flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
            04 · Indian Recipes
          </span>
          <h2 className="font-headline text-headline-sm md:text-headline-md text-light-primary leading-snug">
            What Essential Spices Improve Indian Recipes Immediately?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
            Whole green cardamom, Kashmiri red chilli, Tellicherry black pepper, dried kokum, and crushed kasuri methi transform everyday Indian recipes in seconds. Step inside{' '}
            <a
              href="/khari-baoli-spice-market"
              onClick={(e) => handleInternal(e, () => onOpenArticleById('blog-morning-spice-markets'))}
              className={INTERNAL_LINK_CLASS}
            >
              Khari Baoli spice market at dawn
            </a>{' '}
            and read{' '}
            <a
              href="/india-street-food-diaries"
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
        </article>
      </div>
    </section>
  );
}
