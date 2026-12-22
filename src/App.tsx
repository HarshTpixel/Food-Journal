import { useEffect, useMemo, useState, FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  Check,
  ChefHat,
  Globe,
  Mail,
  Plus,
  RotateCcw,
  Star,
  Utensils,
  Wine,
} from 'lucide-react';
import {
  CHEF_SPOTLIGHT,
  CUISINE_GUIDES,
  EDITORIAL_INTRO_ACCENT_IMAGE,
  EDITORIAL_INTRO_MAIN_IMAGE,
  EXPERIENCE_MOODS,
  JOURNAL_ARTICLES,
  RECIPES,
  RESTAURANTS,
  TESTIMONIALS,
  type CuisineGuide,
  type ExperienceMood,
  type JournalArticle,
  type Recipe,
  type Restaurant,
} from './data/journalData';
import { EditorialImage } from './components/EditorialImage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';
import { ArticleModal } from './components/ArticleModal';
import { RecipeModal } from './components/RecipeModal';
import { RestaurantModal } from './components/RestaurantModal';
import { CuisineModal } from './components/CuisineModal';
import { ScrollReveal } from './components/ScrollReveal';
import { EveningCurator } from './components/EveningCurator';
import { SavedDrawer, type DrawerTab } from './components/SavedDrawer';
import { LiquidRevealSurface } from './components/LiquidRevealSurface';
import { MenuCardsSection } from './components/MenuCardsSection';
import { EditorialHome } from './components/EditorialHome';
import { BlogPage } from './components/BlogPage';
import { MumbaiDiningMap } from './components/MumbaiDiningMap';
import { QuickSearchModal } from './components/QuickSearchModal';
import { NotFoundPage } from './components/NotFoundPage';
import { useTheme } from './lib/useTheme';
import {
  ITINERARY_SLOTS,
  formatItineraryText,
  getAverageUserRating,
  loadItinerary,
  loadUserReviews,
  saveItinerary,
  saveUserReviews,
  type ItineraryStop,
  type UserReview,
} from './lib/diningStore';
import {
  PAGES,
  navigatePath,
  parseRoutePath,
  type PageId,
} from './lib/router';
import {
  applyDocumentSeo,
  buildStructuredData,
  getContentPath,
  getSeoForState,
  resolveArticleById,
  resolveRecipeById,
  resolveRestaurantById,
  type ContentRef,
} from './lib/seo';
import { BLOG_POSTS, type BlogPost } from './data/blogData';
import { useScrollMetrics } from './hooks/useScrollProgress';

export default function App() {
  const { scrollY, progress } = useScrollMetrics();

  // Resolve initial route from History API pathname (or redirect legacy #/ URLs cleanly)
  const [initialRoute] = useState(() =>
    typeof window !== 'undefined'
      ? parseRoutePath(window.location.pathname, window.location.hash)
      : {
          page: 'home' as PageId,
          content: null,
          normalizedPath: '/',
          wasLegacyHash: false,
          isNotFound: false,
        }
  );

  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [isNotFound, setIsNotFound] = useState<boolean>(initialRoute.isNotFound);
  const [missingPath, setMissingPath] = useState<string>(initialRoute.normalizedPath);
  const [activeBlogPostId, setActiveBlogPostId] = useState<string | null>(
    initialRoute.content?.kind === 'blog' ? initialRoute.content.id : null
  );

  const navigateTo = (page: PageId) => {
    setIsNotFound(false);
    setActivePage(page);
    setActiveBlogPostId(null);
    setActiveRestaurant(null);
    setActiveArticle(null);
    setActiveRecipe(null);
    navigatePath(PAGES[page].href);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Replace legacy hash URLs (e.g. /#/restaurants -> /restaurants) or /home -> / immediately
  // Do NOT overwrite an unknown URL so visitors see the custom 404 page at that path
  useEffect(() => {
    if (
      !initialRoute.isNotFound &&
      (initialRoute.wasLegacyHash ||
        window.location.pathname !== initialRoute.normalizedPath)
    ) {
      navigatePath(initialRoute.normalizedPath, true);
    }
  }, [initialRoute]);

  // Sync app state when user navigates with browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const next = parseRoutePath(window.location.pathname, window.location.hash);
      if (next.wasLegacyHash && !next.isNotFound) {
        navigatePath(next.normalizedPath, true);
      }
      setIsNotFound(next.isNotFound);
      setMissingPath(next.normalizedPath);
      setActivePage(next.page);
      setActiveBlogPostId(next.content?.kind === 'blog' ? next.content.id : null);
      setActiveRestaurant(
        next.content?.kind === 'restaurant'
          ? resolveRestaurantById(next.content.id)
          : null
      );
      setActiveArticle(
        next.content?.kind === 'article'
          ? resolveArticleById(next.content.id)
          : null
      );
      setActiveRecipe(
        next.content?.kind === 'recipe'
          ? resolveRecipeById(next.content.id)
          : null
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Light / Dark theme persisted locally
  const { theme, toggleTheme } = useTheme();

  // Testimonial slider
  const [currentSlide, setCurrentSlide] = useState(0);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(() => {
    try {
      return localStorage.getItem('tfj_newsletter_subscribed') === 'true';
    } catch {
      return false;
    }
  });

  // Saved bookmarks persisted locally
  const [bookmarkedArticles, setBookmarkedArticles] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('tfj_saved_articles') || '[]');
    } catch {
      return [];
    }
  });
  const [bookmarkedRecipes, setBookmarkedRecipes] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('tfj_saved_recipes') || '[]');
    } catch {
      return [];
    }
  });

  // Saved reviews & Mumbai itinerary persisted locally
  const [userReviews, setUserReviews] = useState<Record<string, UserReview[]>>(() =>
    loadUserReviews()
  );
  const [itinerary, setItinerary] = useState<ItineraryStop[]>(() => loadItinerary());

  // Google Maps demo quota notice state
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Mumbai restaurants filter, sort, and map selection state
  const [areaFilter, setAreaFilter] = useState('All');
  const [budgetFilter, setBudgetFilter] = useState<
    'all' | 'under-2000' | '2000-5000' | 'over-5000'
  >('all');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'price-desc'>('rating');
  const [selectedMapId, setSelectedMapId] = useState<string | null>(null);

  // Interactive modals
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationRestaurant, setReservationRestaurant] = useState<string | undefined>(
    undefined
  );
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(() =>
    initialRoute.content?.kind === 'restaurant'
      ? resolveRestaurantById(initialRoute.content.id)
      : null
  );
  const [activeCuisine, setActiveCuisine] = useState<CuisineGuide | null>(null);
  const [activeExperience, setActiveExperience] = useState<ExperienceMood | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(() =>
    initialRoute.content?.kind === 'article'
      ? resolveArticleById(initialRoute.content.id)
      : null
  );
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(() =>
    initialRoute.content?.kind === 'recipe'
      ? resolveRecipeById(initialRoute.content.id)
      : null
  );
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [savedDrawerTab, setSavedDrawerTab] = useState<DrawerTab>('itinerary');
  const [searchOpen, setSearchOpen] = useState(false);

  // Openers / closers that give every blog post, story, recipe, and restaurant its own clean URL
  const openRestaurant = (rest: Restaurant) => {
    setIsNotFound(false);
    setActiveRestaurant(rest);
    setActiveArticle(null);
    setActiveRecipe(null);
    navigatePath(getContentPath(rest.id, 'restaurants'));
  };

  const closeRestaurant = () => {
    setActiveRestaurant(null);
    navigatePath(PAGES[activePage].href);
  };

  const openArticle = (article: JournalArticle) => {
    const blogMatch = BLOG_POSTS.find((p) => p.id === article.id);
    if (blogMatch) {
      openBlogPost(blogMatch);
      return;
    }
    setIsNotFound(false);
    setActiveArticle(article);
    setActiveRestaurant(null);
    setActiveRecipe(null);
    navigatePath(getContentPath(article.id, 'stories'));
  };

  const closeArticle = () => {
    setActiveArticle(null);
    navigatePath(PAGES[activePage].href);
  };

  const openRecipe = (recipe: Recipe) => {
    setIsNotFound(false);
    setActiveRecipe(recipe);
    setActiveRestaurant(null);
    setActiveArticle(null);
    navigatePath(getContentPath(recipe.id, 'stories'));
  };

  const closeRecipe = () => {
    setActiveRecipe(null);
    navigatePath(PAGES[activePage].href);
  };

  const openBlogPost = (post: BlogPost) => {
    setIsNotFound(false);
    setActivePage('blog');
    setActiveBlogPostId(post.id);
    setActiveRestaurant(null);
    setActiveArticle(null);
    setActiveRecipe(null);
    navigatePath(getContentPath(post.id, 'blog'));
  };

  const closeBlogPost = () => {
    setActiveBlogPostId(null);
    navigatePath(PAGES.blog.href);
  };

  // Update <title>, meta description, robots, OpenGraph, Twitter Card, self-referencing canonical URL, and JSON-LD
  useEffect(() => {
    const contentRef: ContentRef | null = isNotFound
      ? null
      : activeRestaurant
        ? { kind: 'restaurant', id: activeRestaurant.id }
        : activeArticle
          ? { kind: 'article', id: activeArticle.id }
          : activeRecipe
            ? { kind: 'recipe', id: activeRecipe.id }
            : activePage === 'blog' && activeBlogPostId
              ? { kind: 'blog', id: activeBlogPostId }
              : null;
    const seo = getSeoForState(activePage, contentRef, isNotFound, missingPath);
    const jsonLd = isNotFound ? undefined : buildStructuredData(activePage, contentRef);
    applyDocumentSeo(seo, jsonLd, { isNotFound });
  }, [activePage, activeBlogPostId, activeRestaurant, activeArticle, activeRecipe, isNotFound, missingPath]);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const toggleArticleBookmark = (id: string) => {
    setBookmarkedArticles((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('tfj_saved_articles', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      showToast(exists ? 'Removed from saved stories.' : 'Story saved to your reading list.');
      return next;
    });
  };

  const toggleRecipeBookmark = (id: string) => {
    setBookmarkedRecipes((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('tfj_saved_recipes', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      showToast(exists ? 'Removed from saved recipes.' : 'Recipe saved to your kitchen box.');
      return next;
    });
  };

  // Listen for Maps quota exceeded event from main.tsx
  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Global Cmd/Ctrl + K shortcut for Quick Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAddReview = (
    restaurantId: string,
    rating: number,
    author: string,
    comment: string
  ) => {
    const newReview: UserReview = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      author,
      rating,
      comment,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setUserReviews((prev) => {
      const next = {
        ...prev,
        [restaurantId]: [newReview, ...(prev[restaurantId] ?? [])],
      };
      saveUserReviews(next);
      return next;
    });
    showToast('Review saved to this browser.');
  };

  const handleDeleteReview = (restaurantId: string, reviewId: string) => {
    setUserReviews((prev) => {
      const nextList = (prev[restaurantId] ?? []).filter((r) => r.id !== reviewId);
      const next = { ...prev, [restaurantId]: nextList };
      saveUserReviews(next);
      return next;
    });
    showToast('Review note removed.');
  };

  const handleToggleItinerary = (restaurant: Restaurant) => {
    setItinerary((prev) => {
      const exists = prev.some((stop) => stop.restaurantId === restaurant.id);
      let next: ItineraryStop[];
      if (exists) {
        next = prev.filter((stop) => stop.restaurantId !== restaurant.id);
        showToast(`Removed ${restaurant.name} from your itinerary.`);
      } else {
        const defaultSlot = ITINERARY_SLOTS[prev.length % ITINERARY_SLOTS.length];
        next = [
          ...prev,
          { restaurantId: restaurant.id, slotLabel: defaultSlot, note: '' },
        ];
        showToast(`Added ${restaurant.name} to your Mumbai itinerary.`);
      }
      saveItinerary(next);
      return next;
    });
  };

  const handleMoveItineraryStop = (index: number, direction: -1 | 1) => {
    setItinerary((prev) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const next = [...prev];
      const temp = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = temp;
      saveItinerary(next);
      return next;
    });
  };

  const handleRemoveItineraryStop = (restaurantId: string) => {
    setItinerary((prev) => {
      const next = prev.filter((stop) => stop.restaurantId !== restaurantId);
      saveItinerary(next);
      return next;
    });
    showToast('Removed stop from your itinerary.');
  };

  const handleUpdateItineraryStop = (
    restaurantId: string,
    patch: Partial<Pick<ItineraryStop, 'slotLabel' | 'note'>>
  ) => {
    setItinerary((prev) => {
      const next = prev.map((stop) =>
        stop.restaurantId === restaurantId ? { ...stop, ...patch } : stop
      );
      saveItinerary(next);
      return next;
    });
  };

  const handleCopyItinerary = () => {
    const text = formatItineraryText(itinerary, RESTAURANTS);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('Mumbai itinerary copied to clipboard.'))
        .catch(() => showToast('Itinerary ready to view inside your Trip tab.'));
    } else {
      showToast('Itinerary ready to view inside your Trip tab.');
    }
  };

  const handleOpenReservation = (restaurantLabel?: string) => {
    setReservationRestaurant(restaurantLabel);
    setReservationOpen(true);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    try {
      localStorage.setItem('tfj_newsletter_subscribed', 'true');
      localStorage.setItem('tfj_newsletter_email', newsletterEmail.trim());
    } catch {
      // Ignore storage errors
    }
    setNewsletterEmail('');
    showToast('Welcome to The Food Journal Sunday dispatch.');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredArticle = JOURNAL_ARTICLES[0];
  const supportingArticles = JOURNAL_ARTICLES.slice(1);
  const slide = TESTIMONIALS[currentSlide];

  // Subtle depth offset for editorial intro accent image
  const introAccentShift = Math.round(
    Math.max(-24, Math.min(24, scrollY * -0.04))
  );

  const areaOptions = useMemo(
    () => ['All', ...Array.from(new Set(RESTAURANTS.map((r) => r.area)))],
    []
  );

  const cuisineOptions = useMemo(
    () => ['All', ...Array.from(new Set(RESTAURANTS.map((r) => r.cuisineTag)))],
    []
  );

  const itineraryIds = useMemo(
    () => itinerary.map((stop) => stop.restaurantId),
    [itinerary]
  );

  const filteredRestaurants = useMemo(() => {
    const list = RESTAURANTS.filter((r) => {
      if (areaFilter !== 'All' && r.area !== areaFilter) return false;
      if (cuisineFilter !== 'All' && r.cuisineTag !== cuisineFilter) return false;
      if (budgetFilter === 'under-2000' && r.priceForTwo >= 2000) return false;
      if (
        budgetFilter === '2000-5000' &&
        (r.priceForTwo < 2000 || r.priceForTwo > 5000)
      ) {
        return false;
      }
      if (budgetFilter === 'over-5000' && r.priceForTwo <= 5000) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.priceForTwo - b.priceForTwo);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.priceForTwo - a.priceForTwo);
    } else {
      sorted.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
    return sorted;
  }, [areaFilter, budgetFilter, cuisineFilter, sortBy]);

  const hasActiveFilters =
    areaFilter !== 'All' ||
    budgetFilter !== 'all' ||
    cuisineFilter !== 'All' ||
    sortBy !== 'rating';

  const resetRestaurantFilters = () => {
    setAreaFilter('All');
    setBudgetFilter('all');
    setCuisineFilter('All');
    setSortBy('rating');
    setSelectedMapId(null);
  };

  useEffect(() => {
    if (
      selectedMapId &&
      !filteredRestaurants.some((r) => r.id === selectedMapId)
    ) {
      setSelectedMapId(null);
    }
  }, [filteredRestaurants, selectedMapId]);

  const totalSavedCount =
    bookmarkedArticles.length + bookmarkedRecipes.length + itinerary.length;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        onOpenReservation={() => handleOpenReservation()}
        onOpenSearch={() => setSearchOpen(true)}
        scrollProgress={progress}
        activePage={activePage}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main key={isNotFound ? '404' : activePage} className="flex-1 overflow-x-clip animate-page-enter">
        {isNotFound ? (
          <NotFoundPage
            missingPath={missingPath}
            onNavigate={navigateTo}
            onOpenSearch={() => setSearchOpen(true)}
          />
        ) : (
        <>
        {/* 1. HOME PAGE — Cover Hero + Revolving Conveyor Belt + Highlights */}
        {activePage === 'home' && (
          <EditorialHome
            onNavigate={navigateTo}
            onReserve={(label) => handleOpenReservation(label)}
            onOpenRestaurant={openRestaurant}
            onOpenArticle={openArticle}
            onOpenRecipe={openRecipe}
            onNotify={showToast}
          />
        )}

        {/* 2. MENU PAGE — À La Carte Plates + World of Flavours */}
        {activePage === 'menu' && (
          <MenuCardsSection
            id="menu-cards"
            onReserve={(label) => handleOpenReservation(label)}
            onOpenRestaurant={openRestaurant}
            onOpenRecipe={openRecipe}
            onOpenCuisine={(cuisine) => setActiveCuisine(cuisine)}
            onNotify={showToast}
          />
        )}

        {/* BLOG PAGE — Field Notes, Search, Categories & Full Article Reader */}
        {activePage === 'blog' && (
          <BlogPage
            bookmarkedIds={bookmarkedArticles}
            onToggleBookmark={toggleArticleBookmark}
            activePostId={activeBlogPostId}
            onOpenPost={openBlogPost}
            onClosePost={closeBlogPost}
            onNavigate={navigateTo}
            onOpenContentPath={(path) => {
              const parsed = parseRoutePath(path);
              if (parsed.content?.kind === 'recipe') {
                const recipe = resolveRecipeById(parsed.content.id);
                if (recipe) openRecipe(recipe);
              } else if (parsed.content?.kind === 'restaurant') {
                const rest = resolveRestaurantById(parsed.content.id);
                if (rest) openRestaurant(rest);
              } else if (parsed.content?.kind === 'article') {
                const article = resolveArticleById(parsed.content.id);
                if (article) openArticle(article);
              } else {
                navigateTo(parsed.page);
              }
            }}
          />
        )}

        {/* ABOUT US PAGE */}
        {activePage === 'about' && (
        <section
          id="about"
          className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section border-b border-light-outline-variant"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <ScrollReveal variant="slide-left" className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Editor's Note
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                MORE THAN JUST FOOD. IT'S AN EXPERIENCE.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Every memorable meal begins long before the first course arrives at the table. It lives in the morning hush of a spice market in Old Delhi, the patient fold of hand-rolled pasta in Emilia-Romagna, and the quiet confidence of a chef seasoning broth by instinct.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                The Food Journal brings together discerning restaurant guides, long-form culinary essays, and heirloom kitchen recipes in one tactile publication.
              </p>
              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-body text-title-md text-light-primary">
                    Elena Vance-Moretti
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Editor-in-Chief · London &amp; Milan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openArticle(featuredArticle)}
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors duration-200 cursor-pointer shrink-0 group"
                >
                  <span>Read Featured Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 grid grid-cols-12 gap-8 items-end">
              <ScrollReveal variant="scale-in" delay={120} className="col-span-12 sm:col-span-8 editorial-arch-soft overflow-hidden bg-light-surface-container-high">
                <LiquidRevealSurface
                  src={EDITORIAL_INTRO_MAIN_IMAGE}
                  alt="Chef plating delicate microgreens with brass tweezers in warm morning light"
                  fallbackTitle="Culinary Craft"
                  revealRadius={105}
                  veilTone="silver"
                  className="w-full aspect-[3/4]"
                  imageClassName="w-full h-full object-cover"
                />
              </ScrollReveal>
              <div
                className="parallax-hero col-span-12 sm:col-span-4 flex flex-col gap-6 will-change-transform"
                style={{ transform: `translateY(${introAccentShift}px)` }}
              >
                <ScrollReveal variant="fade-up" delay={240}>
                  <div className="overflow-hidden bg-light-surface-container-high">
                    <EditorialImage
                      src={EDITORIAL_INTRO_ACCENT_IMAGE}
                      alt="Artisan sourdough bread, cultured butter, and crystal wine glass on warm linen"
                      fallbackTitle="Sourdough & Wine"
                      className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700 ease-image-zoom"
                    />
                  </div>
                </ScrollReveal>
                <ScrollReveal variant="fade-up" delay={340}>
                  <blockquote className="pt-4 border-t border-light-outline-variant">
                    <p className="font-headline text-lg italic text-light-primary leading-snug">
                      &ldquo;Hospitality is the art of making a stranger feel like the table was set solely for them.&rdquo;
                    </p>
                  </blockquote>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* RESTAURANTS PAGE */}
        {activePage === 'restaurants' && (
        <section
          id="restaurants"
          className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section"
        >
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant mb-gutter-lg">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  Curated Dining Guide
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                  PLACES WORTH SAVOURING.
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Six vetted Mumbai dining rooms—filter by neighborhood, budget, or cuisine to update both the live map and guide below.
              </p>
            </div>
          </ScrollReveal>

          {/* Open Underline Filter & Sort Bar */}
          <div className="mb-10 pb-6 border-b border-light-outline-variant flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 items-end">
              <label className="lg:col-span-3 flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-[0.18em] text-light-on-surface-variant">
                  Area
                </span>
                <select
                  aria-label="Filter by Mumbai area"
                  value={areaFilter}
                  onChange={(e) => setAreaFilter(e.target.value)}
                  className="py-2 bg-transparent border-0 border-b border-light-outline font-body text-body-sm text-light-primary focus:border-light-secondary focus:outline-none cursor-pointer"
                >
                  {areaOptions.map((area) => (
                    <option key={area} value={area}>
                      {area === 'All' ? 'All Areas' : area}
                    </option>
                  ))}
                </select>
              </label>

              <label className="lg:col-span-3 flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-[0.18em] text-light-on-surface-variant">
                  Cuisine
                </span>
                <select
                  aria-label="Filter by cuisine"
                  value={cuisineFilter}
                  onChange={(e) => setCuisineFilter(e.target.value)}
                  className="py-2 bg-transparent border-0 border-b border-light-outline font-body text-body-sm text-light-primary focus:border-light-secondary focus:outline-none cursor-pointer"
                >
                  {cuisineOptions.map((cuisine) => (
                    <option key={cuisine} value={cuisine}>
                      {cuisine === 'All' ? 'All Cuisines' : cuisine}
                    </option>
                  ))}
                </select>
              </label>

              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-[0.18em] text-light-on-surface-variant">
                  Budget for Two
                </span>
                <div
                  role="group"
                  aria-label="Filter by budget"
                  className="flex flex-wrap items-center gap-5 border-b border-light-outline/60"
                >
                  {(
                    [
                      { id: 'all', label: 'Any' },
                      { id: 'under-2000', label: '< ₹2k' },
                      { id: '2000-5000', label: '₹2k–5k' },
                      { id: 'over-5000', label: '₹5k+' },
                    ] as const
                  ).map((opt) => {
                    const active = budgetFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBudgetFilter(opt.id)}
                        className={`relative py-2 font-label text-[11px] uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                          active
                            ? 'text-light-secondary font-bold'
                            : 'text-light-on-surface-variant hover:text-light-primary'
                        }`}
                      >
                        {opt.label}
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 -bottom-px h-[2px] bg-light-secondary"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="lg:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-[0.18em] text-light-on-surface-variant">
                  Sort
                </span>
                <select
                  aria-label="Sort restaurants"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'rating' | 'price-asc' | 'price-desc')
                  }
                  className="py-2 bg-transparent border-0 border-b border-light-outline font-body text-body-sm text-light-primary focus:border-light-secondary focus:outline-none cursor-pointer"
                >
                  <option value="rating">Top Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                Showing{' '}
                <span className="text-light-primary font-bold">
                  {filteredRestaurants.length}
                </span>{' '}
                of {RESTAURANTS.length} Mumbai restaurants
              </p>

              <div className="flex items-center gap-4">
                {itinerary.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSavedDrawerTab('itinerary');
                      setSavedDrawerOpen(true);
                    }}
                    className="font-label text-label-sm uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors cursor-pointer tabular-nums whitespace-nowrap"
                  >
                    Open Trip ({itinerary.length})
                  </button>
                )}
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetRestaurantFilters}
                    className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-wider text-light-primary hover:text-light-secondary transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Filters</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Google Maps Neighborhood Dining Map */}
          <MumbaiDiningMap
            restaurants={filteredRestaurants}
            selectedId={selectedMapId}
            onSelectRestaurantId={setSelectedMapId}
            onInspectRestaurant={openRestaurant}
            itineraryIds={itineraryIds}
            onToggleItinerary={handleToggleItinerary}
            quotaExceeded={quotaExceeded}
            theme={theme}
          />

          {/* Synchronized Frameless Restaurant Grid */}
          {filteredRestaurants.length === 0 ? (
            <div className="py-16 border-y border-light-outline-variant text-center flex flex-col items-center gap-3">
              <p className="font-headline text-headline-sm text-light-primary">
                No Mumbai restaurants match those filters.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
                Broaden your budget, area, or cuisine selection to explore all six vetted dining rooms.
              </p>
              <button
                type="button"
                onClick={resetRestaurantFilters}
                className="mt-1 inline-flex items-center gap-2 px-6 py-3 bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest hover:bg-light-secondary transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 items-start mt-12">
              {filteredRestaurants.map((rest, idx) => {
                const inItinerary = itineraryIds.includes(rest.id);
                const localReviews = userReviews[rest.id] ?? [];
                const avgUser = getAverageUserRating(localReviews);
                const isSelected = selectedMapId === rest.id;
                const isMiddleOffset = idx % 3 === 1;
                return (
                  <ScrollReveal
                    key={rest.id}
                    variant="mask-up"
                    delay={idx * 70}
                    className={isMiddleOffset ? 'lg:mt-10' : ''}
                  >
                    <article
                      onClick={() => openRestaurant(rest)}
                      className="group flex flex-col gap-4 cursor-pointer"
                    >
                      <div
                        className={`overflow-hidden bg-light-surface-container-high ${
                          idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'
                        } ${isSelected ? 'ring-2 ring-light-secondary ring-offset-4 ring-offset-light-surface' : ''}`}
                      >
                        <EditorialImage
                          src={rest.image}
                          alt={rest.alt}
                          fallbackTitle={rest.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <span className="font-label text-label-sm uppercase tracking-[0.16em] text-light-secondary">
                            {rest.area} · {rest.cuisineTag}
                          </span>
                          <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary tabular-nums shrink-0">
                            <Star className="w-3.5 h-3.5 text-light-secondary fill-current" aria-hidden="true" />
                            {rest.rating}
                          </span>
                        </div>
                        <h3 className="font-headline text-[28px] leading-[1.15] text-light-primary group-hover:text-light-secondary transition-colors">
                          {rest.name}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {rest.cuisine} · {rest.city}
                        </p>
                        <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                          {rest.summary}
                        </p>
                        {avgUser !== null && (
                          <p className="font-label text-[11px] uppercase tracking-wider text-light-secondary tabular-nums pt-0.5">
                            Your rating: {avgUser.toFixed(1)}/5 · {localReviews.length}{' '}
                            {localReviews.length === 1 ? 'note' : 'notes'}
                          </p>
                        )}
                      </div>
                      <footer className="pt-3 border-t border-light-outline-variant/85 flex items-center justify-between gap-2">
                        <span className="font-label text-label-md text-light-primary tabular-nums">
                          {rest.priceAvg}
                        </span>
                        <div className="flex items-center gap-4 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleItinerary(rest);
                            }}
                            aria-label={
                              inItinerary
                                ? `Remove ${rest.name} from itinerary`
                                : `Add ${rest.name} to itinerary`
                            }
                            className={`inline-flex items-center gap-1 font-label text-[11px] uppercase tracking-[0.14em] border-b pb-0.5 transition-colors cursor-pointer whitespace-nowrap ${
                              inItinerary
                                ? 'border-light-secondary text-light-secondary font-bold'
                                : 'border-transparent text-light-on-surface-variant hover:border-light-secondary hover:text-light-secondary'
                            }`}
                          >
                            {inItinerary ? (
                              <>
                                <Check className="w-3 h-3" aria-hidden="true" />
                                <span>In Trip</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" aria-hidden="true" />
                                <span>Trip</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openRestaurant(rest);
                            }}
                            className="inline-flex items-center gap-1 font-body text-label-md uppercase tracking-[0.14em] text-light-primary hover:text-light-secondary transition-colors duration-200 cursor-pointer"
                          >
                            <span>Explore</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                          </button>
                        </div>
                      </footer>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </section>
        )}

        {/* WORLD OF FLAVOURS (MENU PAGE) */}
        {activePage === 'menu' && (
        <section
          id="flavours"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-section"
        >
          <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
            <ScrollReveal variant="fade-up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                    Global Palate
                  </span>
                  <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary">
                    A WORLD OF FLAVOURS
                  </h2>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  Select a culinary tradition to explore signature dishes, regional ingredients, and our editors' favourite tables.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {CUISINE_GUIDES.map((cuisine, idx) => (
                <ScrollReveal
                  key={cuisine.id}
                  variant="scale-in"
                  delay={(idx % 3) * 90}
                  className={idx % 3 === 1 ? 'lg:mt-10' : ''}
                >
                  <button
                    type="button"
                    onClick={() => setActiveCuisine(cuisine)}
                    className="group relative aspect-[3/4] overflow-hidden block text-left w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary hover:-translate-y-1 transition-transform duration-300"
                  >
                    <EditorialImage
                      src={cuisine.image}
                      alt={cuisine.alt}
                      fallbackTitle={cuisine.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-kado-obsidian via-kado-obsidian/70 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-gutter-lg flex flex-col gap-gutter-xs transition-transform duration-300 group-hover:-translate-y-1">
                      <span className="font-label text-label-sm uppercase tracking-widest text-kado-sand">
                        {cuisine.tableCount}
                      </span>
                      <h3 className="font-headline text-headline-md text-kado-ivory">
                        {cuisine.name}
                      </h3>
                      <p className="font-body text-body-sm text-kado-cream/90">
                        {cuisine.description}
                      </p>
                    </div>
                  </button>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* EXPERIENCES (RESTAURANTS PAGE) */}
        {activePage === 'restaurants' && (
        <section
          id="experiences"
          className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section"
        >
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col gap-gutter-sm mb-gutter-xl max-w-2xl">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Curated Moods
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                FIND YOUR NEXT FOOD EXPERIENCE
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            {EXPERIENCE_MOODS.map((exp, idx) => (
              <ScrollReveal
                key={exp.id}
                variant={idx === 0 ? 'slide-left' : idx === 1 ? 'slide-right' : 'mask-up'}
                delay={(idx % 3) * 80}
                className={`${exp.spanClass} ${exp.minHeightClass}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveExperience(exp)}
                  className={`h-full min-h-[inherit] group relative overflow-hidden text-left w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary`}
                >
                  <EditorialImage
                    src={exp.image}
                    alt={exp.alt}
                    fallbackTitle={exp.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                  />
                  <div className={`absolute inset-0 ${exp.gradientClass}`} />
                  <div
                    className={`absolute bottom-0 left-0 ${
                      exp.id === 'hidden-gems' ? 'p-gutter-xl max-w-xl' : 'inset-x-0 p-gutter-lg'
                    } flex flex-col gap-gutter-xs transition-transform duration-300 group-hover:-translate-y-1`}
                  >
                    <span className="font-label text-label-sm uppercase text-kado-sand">
                      {exp.kicker}
                    </span>
                    <h3
                      className={`font-headline text-kado-ivory ${
                        exp.id === 'hidden-gems'
                          ? 'text-headline-lg-mobile md:text-headline-lg'
                          : exp.id === 'fine-dining' || exp.id === 'street-food'
                          ? 'text-headline-md'
                          : 'text-headline-sm'
                      }`}
                    >
                      {exp.title}
                    </h3>
                    {exp.id === 'hidden-gems' && (
                      <p className="font-body text-body-md text-kado-cream/90">
                        {exp.description}
                      </p>
                    )}
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </section>
        )}

        {/* CHEF SPOTLIGHT (STORIES PAGE) */}
        {activePage === 'stories' && (
        <section
          id="chef-stories"
          className="bg-kado-espresso text-kado-ivory py-section overflow-hidden"
        >
          <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <ScrollReveal variant="scale-in" className="lg:col-span-5">
                <div className="editorial-arch overflow-hidden bg-kado-umber">
                  <LiquidRevealSurface
                    src={CHEF_SPOTLIGHT.image}
                    alt={CHEF_SPOTLIGHT.alt}
                    fallbackTitle={CHEF_SPOTLIGHT.name}
                    revealRadius={110}
                    veilTone="espresso"
                    className="w-full aspect-[3/4]"
                    imageClassName="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal variant="slide-right" delay={140} className="lg:col-span-7 flex flex-col gap-gutter-lg">
                <span className="font-label text-label-md uppercase tracking-[0.22em] text-kado-amber">
                  Behind the Apron
                </span>

                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-display-md-mobile md:text-display-md text-kado-ivory">
                    {CHEF_SPOTLIGHT.name}
                  </h2>
                  <p className="font-body text-title-lg text-kado-sand">
                    {CHEF_SPOTLIGHT.role}
                  </p>
                </div>

                <p className="font-body text-body-lg text-kado-cream/90 text-pretty">
                  {CHEF_SPOTLIGHT.bio}
                </p>

                <blockquote className="py-gutter-md border-y border-kado-ivory/20">
                  <p className="font-headline text-2xl md:text-[28px] leading-[1.32] italic text-kado-ivory">
                    &ldquo;{CHEF_SPOTLIGHT.quote}&rdquo;
                  </p>
                </blockquote>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase tracking-[0.2em] text-kado-amber">
                      Signature Dish
                    </span>
                    <span className="font-headline text-xl text-kado-ivory">
                      {CHEF_SPOTLIGHT.signatureDish}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openArticle(CHEF_SPOTLIGHT.interview)}
                    className="shrink-0 inline-flex items-center gap-gutter-sm px-7 py-3.5 bg-kado-copper text-kado-ivory uppercase tracking-[0.16em] hover:bg-kado-ivory hover:text-kado-obsidian transition-colors duration-200 cursor-pointer group"
                  >
                    <span className="font-body text-label-md">Read Chef&apos;s Story</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
        )}

        {/* FOOD JOURNAL (STORIES PAGE) */}
        {activePage === 'stories' && (
        <section
          id="journal"
          className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section border-b border-light-outline-variant"
        >
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  Editorial Dispatches
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                  THE JOURNAL – STORIES BEYOND THE PLATE.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => openArticle(featuredArticle)}
                className="self-start md:self-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-transparent text-light-primary rounded-sm border border-light-primary uppercase tracking-widest hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200 cursor-pointer"
              >
                <span className="font-body text-label-lg">Explore All Stories</span>
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Frameless Featured Article */}
            <ScrollReveal variant="mask-up" className="lg:col-span-7">
              <article
                onClick={() => openArticle(featuredArticle)}
                className="group flex flex-col gap-6 cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden bg-light-surface-container-high">
                  <LiquidRevealSurface
                    src={featuredArticle.image}
                    alt={featuredArticle.alt}
                    fallbackTitle={featuredArticle.title}
                    revealRadius={115}
                    veilTone="silver"
                    className="w-full h-full"
                    imageClassName="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-gutter-md">
                    <span className="font-label text-label-sm uppercase tracking-[0.2em] text-light-secondary">
                      {featuredArticle.kicker}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      {featuredArticle.date} · {featuredArticle.readTime}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary group-hover:text-light-secondary transition-colors duration-200">
                    {featuredArticle.title}
                  </h3>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
                    <span className="font-body text-body-sm text-light-primary">
                      By {featuredArticle.author}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openArticle(featuredArticle);
                      }}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-md uppercase tracking-[0.16em] text-light-secondary hover:text-light-primary transition-colors duration-200 cursor-pointer"
                    >
                      <span>Read Full Story</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>

            {/* Supporting Articles */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              {supportingArticles.map((article, idx) => (
                <ScrollReveal key={article.id} variant="slide-right" delay={idx * 110}>
                  <article
                    onClick={() => openArticle(article)}
                    className={`group grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center cursor-pointer ${
                      idx < supportingArticles.length - 1
                        ? 'pb-gutter-lg border-b border-light-outline-variant'
                        : ''
                    }`}
                  >
                    <div className="sm:col-span-5 aspect-[4/3] overflow-hidden bg-light-surface-container-high">
                      <EditorialImage
                        src={article.image}
                        alt={article.alt}
                        fallbackTitle={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                      />
                    </div>
                    <div className="sm:col-span-7 flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-gutter-sm">
                        <span className="font-label text-label-sm uppercase text-light-secondary">
                          {article.kicker}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-sm text-light-primary group-hover:text-light-secondary transition-colors duration-200">
                        {article.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-1 gap-2">
                        <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                          {article.author} · {article.date}
                        </span>
                        <span className="font-body text-label-sm font-bold uppercase tracking-wider text-light-secondary group-hover:text-light-primary shrink-0">
                          Read
                        </span>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* RECIPES (STORIES PAGE) */}
        {activePage === 'stories' && (
        <section
          id="recipes"
          className="bg-light-surface-container-low border-b border-light-outline-variant py-section"
        >
          <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
            <ScrollReveal variant="fade-up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                    Test Kitchen
                  </span>
                  <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary">
                    FROM OUR KITCHEN TO YOURS
                  </h2>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  Timeless, thoroughly tested recipes from our culinary editors—written with clarity for your home stove.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-12 items-start">
              {RECIPES.map((recipe, idx) => (
                <ScrollReveal
                  key={recipe.id}
                  variant="mask-up"
                  delay={idx * 90}
                  className={idx % 2 === 1 ? 'xl:mt-8' : ''}
                >
                  <article
                    onClick={() => openRecipe(recipe)}
                    className="group flex flex-col gap-4 cursor-pointer"
                  >
                    <div
                      className={`overflow-hidden bg-light-surface-container-high ${
                        idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'
                      }`}
                    >
                      <EditorialImage
                        src={recipe.image}
                        alt={recipe.alt}
                        fallbackTitle={recipe.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm uppercase tracking-[0.16em] text-light-secondary tabular-nums">
                        {recipe.time} · {recipe.difficulty}
                      </span>
                      <h3 className="font-headline text-2xl leading-[1.18] text-light-primary group-hover:text-light-secondary transition-colors">
                        {recipe.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                        {recipe.summary}
                      </p>
                    </div>
                    <footer className="pt-3 border-t border-light-outline-variant/80">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openRecipe(recipe);
                        }}
                        className="inline-flex items-center gap-gutter-xs font-body text-label-md uppercase tracking-[0.16em] text-light-secondary hover:text-light-primary transition-colors duration-200 cursor-pointer"
                      >
                        <span>View Recipe</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </button>
                    </footer>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* 9. WHY FOOD JOURNAL? (ABOUT US PAGE) */}
        {activePage === 'about' && (
        <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section border-b border-light-outline-variant">
          <ScrollReveal variant="fade-up" className="mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Our Philosophy
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary mt-1">
              WHY FOOD JOURNAL?
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            <ScrollReveal variant="fade-up" delay={0}>
              <div className="pt-gutter-md border-t border-light-primary flex flex-col gap-gutter-sm">
                <Utensils className="w-7 h-7 text-light-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Discover Restaurants
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Independent, editor-vetted dining rooms selected for craft, atmosphere, and memorable hospitality.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={90}>
              <div className="pt-gutter-md border-t border-light-primary flex flex-col gap-gutter-sm">
                <Globe className="w-7 h-7 text-light-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Explore Cultures
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Long-form culinary dispatches tracing regional traditions, markets, and ingredients across continents.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={180}>
              <div className="pt-gutter-md border-t border-light-primary flex flex-col gap-gutter-sm">
                <ChefHat className="w-7 h-7 text-light-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Meet the Chefs
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Intimate conversations behind the pass with the visionaries shaping contemporary gastronomy.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={270}>
              <div className="pt-gutter-md border-t border-light-primary flex flex-col gap-gutter-sm">
                <Wine className="w-7 h-7 text-light-secondary" aria-hidden="true" />
                <h3 className="font-headline text-headline-sm text-light-primary">
                  Experience Flavours
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  From chef-tested recipes to curated tasting trails, every detail is designed to be savoured.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>
        )}

        {/* 10. WORDS FROM OUR FOOD LOVERS (STORIES PAGE) */}
        {activePage === 'stories' && (
        <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section">
          <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
            <ScrollReveal variant="fade-up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                    Reader Notes
                  </span>
                  <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary">
                    WORDS FROM OUR FOOD LOVERS
                  </h2>
                </div>

                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentSlide(
                        (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    aria-label="Previous testimonial"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-200 cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % TESTIMONIALS.length)}
                    aria-label="Next testimonial"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-200 cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="scale-in" delay={100}>
              <div className="py-12 md:py-16 border-y border-light-outline-variant">
                <div className="flex flex-col gap-gutter-lg max-w-4xl">
                  <div className="flex items-center gap-1 text-light-secondary" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="font-headline text-3xl md:text-[40px] md:leading-[1.24] text-light-primary italic">
                    &ldquo;{slide.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-gutter-md pt-2">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-headline text-title-lg ${slide.avatarBg}`}
                    >
                      {slide.initials}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-body text-title-md text-light-primary">
                        {slide.name}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {slide.role}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm mt-10 pt-6">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Show testimonial ${idx + 1}`}
                      className={`w-8 h-1 transition-colors cursor-pointer ${
                        idx === currentSlide ? 'bg-light-secondary' : 'bg-light-outline-variant'
                      }`}
                    />
                  ))}
                  <span className="ml-auto font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    0{currentSlide + 1} / 0{TESTIMONIALS.length}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
        )}

        {/* 10b. INTERACTIVE EVENING CURATOR (RESTAURANTS PAGE) */}
        {activePage === 'restaurants' && (
        <EveningCurator
          onSelectRestaurant={openRestaurant}
          onReserve={(label) => handleOpenReservation(label)}
          onSelectArticle={openArticle}
          onSelectRecipe={openRecipe}
        />
        )}

        {/* 11. FULL-BLEED OBSIDIAN NEWSLETTER BAND (HOME & ABOUT PAGES) */}
        {(activePage === 'home' || activePage === 'about') && (
        <section className="bg-kado-espresso text-kado-ivory py-20 md:py-24">
          <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
            <ScrollReveal variant="mask-up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
                <div className="lg:col-span-6 flex flex-col gap-4">
                  <span className="font-label text-label-sm uppercase tracking-[0.24em] text-kado-amber">
                    Weekly Dispatch
                  </span>
                  <h2 className="font-headline text-[36px] leading-[1.08] md:text-[48px] md:leading-[1.06] text-kado-ivory text-balance">
                    Good Food. Great Stories. Straight to Your Inbox.
                  </h2>
                  <p className="font-body text-body-md text-kado-cream/80 max-w-prose leading-relaxed">
                    Receive our Sunday editorial letter featuring new restaurant openings, chef interviews, and seasonal kitchen recipes.
                  </p>
                </div>

                <form
                  onSubmit={handleNewsletterSubmit}
                  className="lg:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-end gap-6"
                >
                  <label className="flex flex-col gap-2 flex-1">
                    <span className="font-label text-[11px] uppercase tracking-[0.2em] text-kado-stone">
                      Email address
                    </span>
                    <div className="relative flex items-center">
                      <Mail
                        className="w-4 h-4 absolute left-0 text-kado-amber"
                        aria-hidden="true"
                      />
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="you@thefoodjournal.com"
                        inputMode="email"
                        className="w-full pl-7 pr-2 py-3 bg-transparent border-0 border-b border-kado-stone/55 font-body text-body-md text-kado-ivory placeholder:text-kado-stone/70 focus:border-kado-amber focus:outline-none transition-colors"
                      />
                    </div>
                  </label>

                  <button
                    type="submit"
                    className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-8 py-3.5 bg-kado-copper text-kado-ivory uppercase tracking-[0.18em] hover:bg-kado-ivory hover:text-kado-obsidian transition-colors duration-200 cursor-pointer"
                  >
                    <span className="font-body text-label-md">Subscribe</span>
                  </button>
                </form>

                {newsletterSubscribed && (
                  <p className="lg:col-span-12 font-body text-body-sm text-kado-amber">
                    Thank you for subscribing. Your first Sunday edition of The Food Journal is on its way.
                  </p>
                )}
              </div>
            </ScrollReveal>
          </div>
        </section>
        )}
        </>
        )}
      </main>

      <Footer
        onOpenReservation={() => handleOpenReservation()}
        onNavigate={navigateTo}
        onNavigatePath={(path) => {
          const parsed = parseRoutePath(path);
          if (parsed.isNotFound) return;
          setIsNotFound(false);
          setActivePage(parsed.page);
          setActiveBlogPostId(null);
          setActiveRestaurant(null);
          setActiveArticle(null);
          setActiveRecipe(null);
          if (parsed.content?.kind === 'blog') {
            setActiveBlogPostId(parsed.content.id);
          } else if (parsed.content?.kind === 'restaurant') {
            const found = RESTAURANTS.find((r) => r.id === parsed.content?.id) ?? null;
            setActiveRestaurant(found);
          } else if (parsed.content?.kind === 'article') {
            const found =
              CHEF_SPOTLIGHT.interview.id === parsed.content.id
                ? CHEF_SPOTLIGHT.interview
                : JOURNAL_ARTICLES.find((a) => a.id === parsed.content?.id) ?? null;
            setActiveArticle(found);
          } else if (parsed.content?.kind === 'recipe') {
            const found = RECIPES.find((r) => r.id === parsed.content?.id) ?? null;
            setActiveRecipe(found);
          }
          navigatePath(parsed.normalizedPath);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />

      {/* Back to Top Scroll Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 left-6 z-40 inline-flex items-center justify-center w-11 h-11 rounded-sm bg-kado-obsidian/95 text-kado-ivory border border-kado-ivory/25 hover:bg-kado-copper hover:border-kado-copper transition-[opacity,transform,background-color] duration-300 cursor-pointer shadow-md ${
          scrollY > 500
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Floating Saved & Itinerary Button */}
      <button
        type="button"
        onClick={() => {
          setSavedDrawerTab(
            itinerary.length > 0 || (bookmarkedArticles.length === 0 && bookmarkedRecipes.length === 0)
              ? 'itinerary'
              : 'stories'
          );
          setSavedDrawerOpen(true);
        }}
        aria-label="Open saved itinerary and reading box"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 h-11 px-4 rounded-sm bg-kado-obsidian/95 text-kado-ivory border border-kado-ivory/25 hover:bg-kado-copper hover:border-kado-copper transition-colors duration-200 cursor-pointer shadow-md"
      >
        <Bookmark className="w-4 h-4 text-kado-sand" aria-hidden="true" />
        <span className="font-label text-label-sm uppercase tracking-widest whitespace-nowrap">
          Saved
          {totalSavedCount > 0 && (
            <span className="ml-1.5 tabular-nums text-kado-sand">
              ({totalSavedCount})
            </span>
          )}
        </span>
      </button>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 right-6 z-50 bg-kado-espresso text-kado-ivory border border-kado-amber px-gutter-lg py-gutter-md rounded-sm flex items-center gap-gutter-md max-w-md shadow-lg"
        >
          <BookOpen className="w-5 h-5 text-kado-amber shrink-0" aria-hidden="true" />
          <span className="font-body text-body-sm">{toastMessage}</span>
        </div>
      )}

      {/* Interactive Modals */}
      <QuickSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectRestaurant={openRestaurant}
        onSelectRecipe={openRecipe}
        onSelectArticle={openArticle}
        onSelectBlogPost={openBlogPost}
      />

      <ReservationModal
        isOpen={reservationOpen}
        initialRestaurant={reservationRestaurant}
        onClose={() => setReservationOpen(false)}
        onConfirm={(msg) => showToast(msg)}
      />

      <RestaurantModal
        restaurant={activeRestaurant}
        onClose={closeRestaurant}
        onReserve={(label) => handleOpenReservation(label)}
        inItinerary={activeRestaurant ? itineraryIds.includes(activeRestaurant.id) : false}
        onToggleItinerary={handleToggleItinerary}
        userReviews={activeRestaurant ? userReviews[activeRestaurant.id] ?? [] : []}
        onAddReview={handleAddReview}
        onDeleteReview={handleDeleteReview}
      />

      <CuisineModal
        cuisine={activeCuisine}
        experience={activeExperience}
        onClose={() => {
          setActiveCuisine(null);
          setActiveExperience(null);
        }}
        onOpenReservation={() => handleOpenReservation()}
      />

      <ArticleModal
        article={activeArticle}
        isBookmarked={activeArticle ? bookmarkedArticles.includes(activeArticle.id) : false}
        onToggleBookmark={toggleArticleBookmark}
        onClose={closeArticle}
      />

      <RecipeModal
        recipe={activeRecipe}
        isBookmarked={activeRecipe ? bookmarkedRecipes.includes(activeRecipe.id) : false}
        onToggleBookmark={toggleRecipeBookmark}
        onClose={closeRecipe}
      />

      <SavedDrawer
        isOpen={savedDrawerOpen}
        initialTab={savedDrawerTab}
        bookmarkedArticles={bookmarkedArticles}
        bookmarkedRecipes={bookmarkedRecipes}
        itinerary={itinerary}
        onClose={() => setSavedDrawerOpen(false)}
        onSelectArticle={openArticle}
        onSelectRecipe={openRecipe}
        onSelectRestaurant={openRestaurant}
        onRemoveArticle={toggleArticleBookmark}
        onRemoveRecipe={toggleRecipeBookmark}
        onMoveItineraryStop={handleMoveItineraryStop}
        onRemoveItineraryStop={handleRemoveItineraryStop}
        onUpdateItineraryStop={handleUpdateItineraryStop}
        onCopyItinerary={handleCopyItinerary}
      />
    </div>
  );
}
