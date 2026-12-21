import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ExternalLink,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
  type BlogPost,
} from '../data/blogData';
import { OFFICIAL_EXTERNAL_LINKS } from '../data/externalLinks';
import { getContentPath } from '../lib/seo';
import type { PageId } from '../lib/router';
import { EditorialImage } from './EditorialImage';
import { ScrollReveal } from './ScrollReveal';

interface BlogPageProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  activePostId?: string | null;
  onOpenPost?: (post: BlogPost) => void;
  onClosePost?: () => void;
  onNavigate?: (page: PageId) => void;
  onOpenContentPath?: (path: string) => void;
}

type ActiveFilter = BlogCategory | 'Saved';

export function BlogPage({
  bookmarkedIds,
  onToggleBookmark,
  activePostId: controlledPostId,
  onOpenPost,
  onClosePost,
  onNavigate,
  onOpenContentPath,
}: BlogPageProps) {
  const [category, setCategory] = useState<ActiveFilter>('All');
  const [query, setQuery] = useState('');
  const [localPostId, setLocalPostId] = useState<string | null>(null);

  const activePostId =
    controlledPostId !== undefined ? controlledPostId : localPostId;

  const activePost = useMemo(
    () => BLOG_POSTS.find((p) => p.id === activePostId) ?? null,
    [activePostId]
  );

  const savedBlogCount = useMemo(
    () => BLOG_POSTS.filter((p) => bookmarkedIds.includes(p.id)).length,
    [bookmarkedIds]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      if (category === 'Saved' && !bookmarkedIds.includes(post.id)) {
        return false;
      }
      if (
        category !== 'All' &&
        category !== 'Saved' &&
        post.category !== category
      ) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.location.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query, bookmarkedIds]);

  const openPost = (post: BlogPost) => {
    if (onOpenPost) {
      onOpenPost(post);
    } else {
      setLocalPostId(post.id);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closePost = () => {
    if (onClosePost) {
      onClosePost();
    } else {
      setLocalPostId(null);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Dedicated Long-Form Article Reader View
  if (activePost) {
    const currentIndex = BLOG_POSTS.findIndex((p) => p.id === activePost.id);
    const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
    const nextPost =
      currentIndex >= 0 && currentIndex < BLOG_POSTS.length - 1
        ? BLOG_POSTS[currentIndex + 1]
        : null;
    const isSaved = bookmarkedIds.includes(activePost.id);

    return (
      <article id="blog" className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-10 md:py-16">
          {/* Top Reader Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-light-outline-variant mb-10">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                closePost();
              }}
              className="inline-flex items-center gap-2 font-body text-label-lg uppercase tracking-widest text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Posts</span>
            </a>

            <button
              type="button"
              onClick={() => onToggleBookmark(activePost.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm border font-label text-label-sm uppercase tracking-widest transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-primary border-light-outline hover:border-light-primary'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isSaved ? 'Saved' : 'Save Post'}</span>
            </button>
          </div>

          {/* Editorial Article Header */}
          <header className="max-w-3xl mx-auto text-center flex flex-col gap-5 mb-10">
            <span className="font-label text-label-md uppercase tracking-[0.2em] text-light-secondary">
              {activePost.category} · {activePost.date} · {activePost.readTime}
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-md text-light-primary text-balance">
              {activePost.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed text-pretty">
              {activePost.excerpt}
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
              <span>
                By <strong className="text-light-primary">{activePost.author}</strong> —{' '}
                {activePost.authorRole}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
                {activePost.location}
              </span>
            </div>
          </header>

          {/* Framed Lead Photograph */}
          <figure className="max-w-4xl mx-auto mb-12">
            <div className="overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container-high aspect-[16/10]">
              <EditorialImage
                src={activePost.image}
                alt={activePost.alt}
                fallbackTitle={activePost.title}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-headline text-sm italic text-light-on-surface-variant text-center">
              {activePost.alt} — photographed for {activePost.kicker}.
            </figcaption>
          </figure>

          {/* Long-Form Reading Column */}
          <div className="max-w-2xl mx-auto flex flex-col gap-6 font-body text-body-lg text-light-on-surface leading-[1.85]">
            {activePost.paragraphs.slice(0, 2).map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:float-left first-letter:font-headline first-letter:text-6xl first-letter:leading-[0.82] first-letter:pr-3 first-letter:pt-1 first-letter:text-light-secondary first-letter:font-semibold'
                    : ''
                }
              >
                {para}
              </p>
            ))}

            {activePost.pullQuote && (
              <blockquote className="my-6 py-7 border-y border-light-outline-variant text-center">
                <p className="font-headline text-headline-md md:text-headline-lg italic text-light-primary leading-snug">
                  &ldquo;{activePost.pullQuote}&rdquo;
                </p>
              </blockquote>
            )}

            {activePost.paragraphs.slice(2).map((para, idx) => (
              <p key={idx + 2}>{para}</p>
            ))}

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-light-outline-variant flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                Filed Under:
              </span>
              {activePost.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setQuery(tag);
                    closePost();
                  }}
                  className="font-label text-label-sm uppercase tracking-widest text-light-secondary border-b border-transparent hover:border-light-secondary transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Internal & Outbound Editorial Reading Links */}
            <aside
              aria-label="Related guides and external sources"
              className="mt-6 p-6 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-sm text-light-on-surface-variant leading-relaxed"
            >
              <span className="block font-label text-label-sm uppercase tracking-widest text-light-secondary mb-2">
                Continue Exploring &amp; Official Sources
              </span>
              <p>
                Plan your next table using our{' '}
                <a
                  href="/restaurants"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('restaurants');
                    }
                  }}
                  className="text-light-secondary font-medium border-b border-light-secondary/45 hover:text-light-primary hover:border-light-primary transition-colors"
                >
                  Mumbai restaurants directory
                </a>
                , try our{' '}
                <a
                  href="/butter-chicken-recipe"
                  onClick={(e) => {
                    if (onOpenContentPath) {
                      e.preventDefault();
                      onOpenContentPath('/butter-chicken-recipe');
                    }
                  }}
                  className="text-light-secondary font-medium border-b border-light-secondary/45 hover:text-light-primary hover:border-light-primary transition-colors"
                >
                  authentic Indian butter chicken recipe
                </a>
                , or explore official regional culinary guides from the{' '}
                <a
                  href={OFFICIAL_EXTERNAL_LINKS.spicesBoardIndia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-primary font-medium border-b border-light-primary/35 hover:text-light-secondary hover:border-light-secondary transition-colors inline-flex items-center gap-1"
                >
                  Spices Board India
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span className="sr-only"> (opens external website)</span>
                </a>{' '}
                and{' '}
                <a
                  href={OFFICIAL_EXTERNAL_LINKS.incredibleIndia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-primary font-medium border-b border-light-primary/35 hover:text-light-secondary hover:border-light-secondary transition-colors inline-flex items-center gap-1"
                >
                  Incredible India
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span className="sr-only"> (opens external website)</span>
                </a>
                .
              </p>
            </aside>
          </div>

          {/* Previous / Next Post Navigation */}
          <nav
            aria-label="Adjacent blog posts"
            className="max-w-4xl mx-auto mt-14 pt-8 border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              {prevPost && (
                <a
                  href={getContentPath(prevPost.id, 'blog')}
                  onClick={(e) => {
                    e.preventDefault();
                    openPost(prevPost);
                  }}
                  className="group text-left inline-flex flex-col gap-1 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant group-hover:text-light-secondary transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Previous Post
                  </span>
                  <span className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors">
                    {prevPost.title}
                  </span>
                </a>
              )}
            </div>
            <div className="sm:text-right">
              {nextPost && (
                <a
                  href={getContentPath(nextPost.id, 'blog')}
                  onClick={(e) => {
                    e.preventDefault();
                    openPost(nextPost);
                  }}
                  className="group text-left sm:text-right inline-flex flex-col sm:items-end gap-1 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant group-hover:text-light-secondary transition-colors">
                    Next Post
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors">
                    {nextPost.title}
                  </span>
                </a>
              )}
            </div>
          </nav>
        </div>
      </article>
    );
  }

  const showFeaturedLayout = category === 'All' && !query.trim() && filteredPosts.length > 0;
  const featuredPost = showFeaturedLayout ? filteredPosts[0] : null;
  const gridPosts = showFeaturedLayout ? filteredPosts.slice(1) : filteredPosts;

  return (
    <section
      id="blog"
      className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section border-b border-light-outline-variant"
    >
      {/* Page Header & Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-[0.2em] text-light-secondary">
            Field Notes &amp; Dispatches
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-primary">
            The Blog
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
            Dawn market walks, practical kitchen techniques, and candid notes from dining rooms across our favourite cities.
          </p>
        </div>

        <label className="relative w-full lg:w-80 shrink-0">
          <span className="sr-only">Search blog posts</span>
          <Search
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts, cities, or chefs..."
            className="w-full pl-10 pr-9 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      {/* Category Underline Tabs */}
      <div
        role="tablist"
        aria-label="Filter blog posts by category"
        className="flex items-center gap-7 overflow-x-auto no-scrollbar border-b border-light-outline-variant mb-gutter-xl"
      >
        {[...BLOG_CATEGORIES, 'Saved' as ActiveFilter].map((cat) => {
          const isSelected = category === cat;
          const label = cat === 'Saved' ? `Saved (${savedBlogCount})` : cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setCategory(cat)}
              className={`relative py-4 font-body text-body-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isSelected
                  ? 'text-light-secondary font-bold'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {label}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-light-secondary"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Featured Lead Post */}
      {featuredPost && (
        <ScrollReveal variant="mask-up" className="mb-gutter-xl">
          <article
            onClick={() => openPost(featuredPost)}
            className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 cursor-pointer hover:border-light-secondary transition-colors"
          >
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-light-surface-container-high min-h-[300px]">
              <EditorialImage
                src={featuredPost.image}
                alt={featuredPost.alt}
                fallbackTitle={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
              />
            </div>

            <div className="lg:col-span-5 p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    Featured · {featuredPost.category}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(featuredPost.id);
                    }}
                    aria-label={
                      bookmarkedIds.includes(featuredPost.id)
                        ? `Remove ${featuredPost.title} from saved`
                        : `Save ${featuredPost.title}`
                    }
                    className="p-1.5 text-light-on-surface-variant hover:text-light-secondary transition-colors cursor-pointer"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${
                        bookmarkedIds.includes(featuredPost.id)
                          ? 'fill-current text-light-secondary'
                          : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary group-hover:text-light-secondary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                {featuredPost.pullQuote && (
                  <p className="font-headline text-body-lg italic text-light-primary pt-3 border-t border-light-outline-variant">
                    &ldquo;{featuredPost.pullQuote}&rdquo;
                  </p>
                )}
              </div>

              <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {featuredPost.author} · {featuredPost.readTime}
                </span>
                <a
                  href={getContentPath(featuredPost.id, 'blog')}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    openPost(featuredPost);
                  }}
                  className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-light-secondary shrink-0"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </ScrollReveal>
      )}

      {/* Post Grid */}
      {filteredPosts.length === 0 ? (
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-12 text-center flex flex-col items-center gap-3">
          <p className="font-headline text-headline-sm text-light-primary">
            {category === 'Saved'
              ? 'No saved blog posts yet.'
              : 'No posts match your current filter.'}
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
            {category === 'Saved'
              ? 'Tap the bookmark icon on any post to keep it in your reading box.'
              : 'Try clearing your search term or switching back to All categories.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-2 px-5 py-2 bg-light-primary text-light-on-primary rounded-sm font-label text-label-sm uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
          >
            Show All Posts
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {gridPosts.map((post, idx) => {
            const isSaved = bookmarkedIds.includes(post.id);
            return (
              <ScrollReveal
                key={post.id}
                variant="fade-up"
                delay={(idx % 3) * 70}
                className="h-full"
              >
                <article
                  onClick={() => openPost(post)}
                  className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between h-full cursor-pointer hover:border-light-secondary hover:-translate-y-0.5 transition-[border-color,transform] duration-200"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-light-surface-container-high">
                      <EditorialImage
                        src={post.image}
                        alt={post.alt}
                        fallbackTitle={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                      />
                    </div>
                    <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                          {post.category} · {post.readTime}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(post.id);
                          }}
                          aria-label={
                            isSaved
                              ? `Remove ${post.title} from saved`
                              : `Save ${post.title}`
                          }
                          className="p-1 text-light-on-surface-variant hover:text-light-secondary transition-colors cursor-pointer shrink-0"
                        >
                          <Bookmark
                            className={`w-4 h-4 ${
                              isSaved ? 'fill-current text-light-secondary' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      <h3 className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors">
                        {post.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                      {post.author} · {post.date}
                    </span>
                    <a
                      href={getContentPath(post.id, 'blog')}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        openPost(post);
                      }}
                      className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-light-secondary shrink-0"
                    >
                      Read
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
