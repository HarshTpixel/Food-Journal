import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  MapPin,
  BookOpen,
  ChefHat,
  FileText,
  ArrowRight,
} from 'lucide-react';
import {
  CHEF_SPOTLIGHT,
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  type JournalArticle,
  type Recipe,
  type Restaurant,
} from '../data/journalData';
import { BLOG_POSTS, type BlogPost } from '../data/blogData';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onSelectArticle: (article: JournalArticle) => void;
  onSelectBlogPost?: (post: BlogPost) => void;
}

type SearchResultItem =
  | {
      key: string;
      group: 'Mumbai Tables';
      title: string;
      meta: string;
      subtitle: string;
      kind: 'restaurant';
      data: Restaurant;
    }
  | {
      key: string;
      group: 'Recipes';
      title: string;
      meta: string;
      subtitle: string;
      kind: 'recipe';
      data: Recipe;
    }
  | {
      key: string;
      group: 'Stories & Interviews';
      title: string;
      meta: string;
      subtitle: string;
      kind: 'article';
      data: JournalArticle;
    }
  | {
      key: string;
      group: 'Field Blog';
      title: string;
      meta: string;
      subtitle: string;
      kind: 'blog';
      data: BlogPost;
    };

function buildCatalog(): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  for (const r of RESTAURANTS) {
    items.push({
      key: `rest-${r.id}`,
      group: 'Mumbai Tables',
      title: r.name,
      meta: `${r.area} · ${r.cuisineTag} · ${r.priceAvg}`,
      subtitle: r.summary,
      kind: 'restaurant',
      data: r,
    });
  }

  for (const rec of RECIPES) {
    items.push({
      key: `rec-${rec.id}`,
      group: 'Recipes',
      title: rec.title,
      meta: `${rec.time} · ${rec.difficulty}`,
      subtitle: rec.summary,
      kind: 'recipe',
      data: rec,
    });
  }

  for (const art of [...JOURNAL_ARTICLES, CHEF_SPOTLIGHT.interview]) {
    items.push({
      key: `art-${art.id}`,
      group: 'Stories & Interviews',
      title: art.title,
      meta: `${art.kicker} · ${art.readTime}`,
      subtitle: art.excerpt,
      kind: 'article',
      data: art,
    });
  }

  for (const post of BLOG_POSTS) {
    items.push({
      key: `blog-${post.id}`,
      group: 'Field Blog',
      title: post.title,
      meta: `${post.kicker} · ${post.readTime}`,
      subtitle: post.excerpt,
      kind: 'blog',
      data: post,
    });
  }

  return items;
}

const ALL_CATALOG_ITEMS = buildCatalog();

const GROUP_ORDER: SearchResultItem['group'][] = [
  'Mumbai Tables',
  'Recipes',
  'Stories & Interviews',
  'Field Blog',
];

function GroupIcon({ group }: { group: SearchResultItem['group'] }) {
  if (group === 'Mumbai Tables') {
    return <MapPin className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />;
  }
  if (group === 'Recipes') {
    return <ChefHat className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />;
  }
  if (group === 'Field Blog') {
    return <FileText className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />;
  }
  return <BookOpen className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />;
}

export function QuickSearchModal({
  isOpen,
  onClose,
  onSelectRestaurant,
  onSelectRecipe,
  onSelectArticle,
  onSelectBlogPost,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(id);
  }, [isOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return [
        ...ALL_CATALOG_ITEMS.filter((i) => i.group === 'Mumbai Tables').slice(0, 4),
        ...ALL_CATALOG_ITEMS.filter((i) => i.group === 'Recipes').slice(0, 2),
        ...ALL_CATALOG_ITEMS.filter((i) => i.group === 'Field Blog').slice(0, 2),
      ];
    }

    return ALL_CATALOG_ITEMS.filter((item) => {
      if (item.kind === 'restaurant') {
        const r = item.data;
        const haystack = [
          r.name,
          r.area,
          r.neighborhood,
          r.cuisine,
          r.cuisineTag,
          r.category,
          r.chef,
          r.summary,
          ...r.tastingHighlights,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(trimmed);
      }
      const haystack = `${item.title} ${item.meta} ${item.subtitle}`.toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [query]);

  const dispatchSelection = (item: SearchResultItem) => {
    onClose();
    if (item.kind === 'restaurant') {
      onSelectRestaurant(item.data);
    } else if (item.kind === 'recipe') {
      onSelectRecipe(item.data);
    } else if (item.kind === 'blog' && onSelectBlogPost) {
      onSelectBlogPost(item.data);
    } else {
      onSelectArticle(item.data);
    }
  };

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0 ? 0 : (prev + 1) % results.length
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0 ? 0 : (prev - 1 + results.length) % results.length
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        dispatchSelection(results[activeIndex]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  if (!isOpen) return null;

  // Build flat index lookup so keyboard highlighting stays synced across groups
  let runningIdx = 0;
  const grouped = GROUP_ORDER.map((group) => ({
    group,
    items: results
      .filter((item) => item.group === group)
      .map((item) => ({ item, flatIndex: runningIdx++ })),
  })).filter((section) => section.items.length > 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search across Mumbai restaurants, recipes, stories, and blog"
      className="fixed inset-0 z-50 bg-light-primary/70 backdrop-blur-[2px] flex items-start justify-center pt-[10vh] px-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-sm max-w-2xl w-full max-h-[76vh] flex flex-col overflow-hidden shadow-xl">
        {/* Search Bar */}
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center gap-3">
          <Search className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Mumbai restaurants, dishes, recipes, or stories..."
            aria-label="Search The Food Journal"
            className="flex-1 bg-transparent font-body text-body-lg text-light-primary placeholder:text-light-on-surface-variant focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="font-label text-[11px] uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-gutter-md">
          {results.length === 0 ? (
            <div className="py-12 text-center text-light-on-surface-variant flex flex-col gap-1.5">
              <p className="font-headline text-headline-sm text-light-primary">
                No matches for “{query}”
              </p>
              <p className="font-body text-body-sm">
                Try searching for Trishna, Colaba, Berry Pulao, risotto, or sourdough.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {grouped.map((section) => (
                <div key={section.group}>
                  <div className="px-2 pb-1.5 flex items-center gap-2 font-label text-[11px] uppercase tracking-widest text-light-secondary">
                    <GroupIcon group={section.group} />
                    <span>{section.group}</span>
                  </div>
                  <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                    {section.items.map(({ item, flatIndex }) => {
                      const active = flatIndex === activeIndex;
                      return (
                        <li key={item.key}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={() => dispatchSelection(item)}
                            className={`w-full text-left px-3 py-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                              active
                                ? 'bg-light-surface-container-high'
                                : 'bg-light-surface hover:bg-light-surface-container-low'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="font-headline text-title-md text-light-primary truncate">
                                {item.title}
                              </p>
                              <p className="font-label text-[11px] uppercase tracking-wider text-light-secondary truncate mt-0.5">
                                {item.meta}
                              </p>
                              <p className="font-body text-xs text-light-on-surface-variant line-clamp-1 mt-0.5">
                                {item.subtitle}
                              </p>
                            </div>
                            <ArrowRight
                              className={`w-4 h-4 shrink-0 transition-transform ${
                                active
                                  ? 'text-light-secondary translate-x-0.5'
                                  : 'text-light-outline'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Keyboard Footer Hint */}
        <div className="px-gutter-lg py-2.5 border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-4 font-label text-[11px] text-light-on-surface-variant">
          <span className="tabular-nums">
            {query.trim()
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'}`
              : 'Suggested across Mumbai Guide, Kitchen & Stories'}
          </span>
          <span className="hidden sm:inline whitespace-nowrap">
            ↑↓ Navigate · Enter Open · Esc Close
          </span>
        </div>
      </div>
    </div>
  );
}
