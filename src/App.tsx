import { useEffect, useRef, useState, FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  ChefHat,
  Globe,
  Mail,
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
import { SavedDrawer } from './components/SavedDrawer';
import { LiquidCursor } from './components/LiquidCursor';
import { LiquidRevealSurface } from './components/LiquidRevealSurface';
import { CulinaryConveyorSection } from './components/CulinaryConveyorSection';
import { DishOrbitSection } from './components/DishOrbitSection';
import { MenuCardsSection } from './components/MenuCardsSection';
import { HomeOrbitHero } from './components/HomeOrbitHero';
import { HomeShowcase } from './components/HomeShowcase';
import { MenuSubNav } from './components/MenuSubNav';
import {
  isMenuFamilyPage,
  PAGES,
  parseHashRoute,
  type PageId,
} from './lib/router';
import { useScrollMetrics } from './hooks/useScrollProgress';

export default function App() {
  const { scrollY, progress } = useScrollMetrics();

  // Client-side hash router so every section lives on its own clean page
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : 'home'
  );

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    const targetHash = `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = PAGES[activePage];
    document.title =
      activePage === 'home'
        ? 'THE FOOD JOURNAL — Discover. Taste. Experience.'
        : `${meta.label} — THE FOOD JOURNAL`;
  }, [activePage]);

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

  // Interactive modals
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationRestaurant, setReservationRestaurant] = useState<string | undefined>(
    undefined
  );
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null);
  const [activeCuisine, setActiveCuisine] = useState<CuisineGuide | null>(null);
  const [activeExperience, setActiveExperience] = useState<ExperienceMood | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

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

  const heroRef = useRef<HTMLElement>(null);
  const featuredArticle = JOURNAL_ARTICLES[0];
  const supportingArticles = JOURNAL_ARTICLES.slice(1);
  const slide = TESTIMONIALS[currentSlide];

  // Subtle scroll depth for home hero portrait
  const heroClamped = Math.min(Math.max(0, scrollY), 700);
  const heroPortraitParallax = {
    transform: `translateY(${Math.round(heroClamped * 0.06)}px)`,
  };

  // Subtle depth offset for editorial intro accent image
  const introAccentShift = Math.round(
    Math.max(-24, Math.min(24, scrollY * -0.04))
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <LiquidCursor />
      <Header
        onOpenReservation={() => handleOpenReservation()}
        scrollProgress={progress}
        activePage={activePage}
        onNavigate={navigateTo}
      />

      {isMenuFamilyPage(activePage) && (
        <MenuSubNav activePage={activePage} onNavigate={navigateTo} />
      )}

      <main key={activePage} className="flex-1 overflow-x-clip">
        {/* HOME PAGE */}
        {activePage === 'home' && (
          <>
            <HomeOrbitHero
              ref={heroRef}
              id="home"
              onOpenRestaurant={(rest) => setActiveRestaurant(rest)}
              onOpenRecipe={(recipe) => setActiveRecipe(recipe)}
              onOpenCuisine={(cuisine) => setActiveCuisine(cuisine)}
              onOpenArticle={(article) => setActiveArticle(article)}
              onNavigate={navigateTo}
              parallaxStyle={heroPortraitParallax}
            />

            <HomeShowcase
              onNavigate={navigateTo}
              onReserve={(label) => handleOpenReservation(label)}
              onOpenRestaurant={(rest) => setActiveRestaurant(rest)}
              onOpenRecipe={(recipe) => setActiveRecipe(recipe)}
              onOpenCuisine={(cuisine) => setActiveCuisine(cuisine)}
              onOpenArticle={(article) => setActiveArticle(article)}
              onOpenSaved={() => setSavedDrawerOpen(true)}
              onNotify={showToast}
            />
          </>
        )}

        {/* TASTING BELT PAGE */}
        {activePage === 'tasting-belt' && (
          <CulinaryConveyorSection
            id="tasting-belt"
            onReserve={(label) => handleOpenReservation(label)}
            onNotify={showToast}
          />
        )}

        {/* DISH ORBIT PAGE */}
        {activePage === 'dish-orbit' && (
          <DishOrbitSection
            id="dish-orbit"
            onReserve={(label) => handleOpenReservation(label)}
            onOpenRestaurant={(rest) => setActiveRestaurant(rest)}
            onOpenRecipe={(recipe) => setActiveRecipe(recipe)}
            onOpenCuisine={(cuisine) => setActiveCuisine(cuisine)}
            onOpenSaved={() => setSavedDrawerOpen(true)}
          />
        )}

        {/* À LA CARTE MENUS PAGE */}
        {activePage === 'menus' && (
          <MenuCardsSection
            id="menu-cards"
            onReserve={(label) => handleOpenReservation(label)}
            onOpenRestaurant={(rest) => setActiveRestaurant(rest)}
            onOpenRecipe={(recipe) => setActiveRecipe(recipe)}
            onOpenCuisine={(cuisine) => setActiveCuisine(cuisine)}
            onNotify={showToast}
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
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors duration-200 cursor-pointer shrink-0 group"
                >
                  <span>Read Issue 14</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 grid grid-cols-12 gap-gutter-md items-end">
              <ScrollReveal variant="scale-in" delay={120} className="col-span-12 sm:col-span-8 overflow-hidden rounded-sm border border-light-outline-variant">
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
                className="parallax-hero col-span-12 sm:col-span-4 flex flex-col gap-gutter-md will-change-transform"
                style={{ transform: `translateY(${introAccentShift}px)` }}
              >
                <ScrollReveal variant="fade-up" delay={240}>
                  <div className="overflow-hidden rounded-sm border border-light-outline-variant">
                    <EditorialImage
                      src={EDITORIAL_INTRO_ACCENT_IMAGE}
                      alt="Artisan sourdough bread, cultured butter, and crystal wine glass on warm linen"
                      fallbackTitle="Sourdough & Wine"
                      className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700 ease-image-zoom"
                    />
                  </div>
                </ScrollReveal>
                <ScrollReveal variant="fade-up" delay={340}>
                  <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md">
                    <p className="font-body text-body-sm italic text-light-primary">
                      "Hospitality is the art of making a stranger feel like the table was set solely for them."
                    </p>
                  </div>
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
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-outline-variant mb-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  Curated Dining Guide
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                  PLACES WORTH SAVOURING.
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Vetted dining rooms across four signature atmospheres, from candlelit tasting counters to open-air skyline terraces.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
            {RESTAURANTS.map((rest, idx) => (
              <ScrollReveal key={rest.id} variant="mask-up" delay={idx * 90} className="h-full">
                <article
                  onClick={() => setActiveRestaurant(rest)}
                  className="group bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between h-full hover:border-light-secondary hover:-translate-y-1 transition-[border-color,transform] duration-300 cursor-pointer"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-light-surface-container-high">
                      <EditorialImage
                        src={rest.image}
                        alt={rest.alt}
                        fallbackTitle={rest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                      />
                    </div>
                    <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-md uppercase text-light-secondary">
                          {rest.category}
                        </span>
                        <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary tabular-nums shrink-0">
                          <Star className="w-3.5 h-3.5 text-light-secondary fill-current" aria-hidden="true" />
                          {rest.rating}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-sm text-light-primary">
                        {rest.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {rest.cuisine} · {rest.city}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {rest.summary}
                      </p>
                    </div>
                  </div>
                  <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-md text-light-primary tabular-nums">
                      {rest.priceAvg}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveRestaurant(rest);
                      }}
                      className="inline-flex items-center gap-1 font-body text-label-lg uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors duration-200 cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  </footer>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
        )}

        {/* WORLD OF FLAVOURS PAGE */}
        {activePage === 'flavours' && (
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {CUISINE_GUIDES.map((cuisine, idx) => (
                <ScrollReveal key={cuisine.id} variant="scale-in" delay={(idx % 3) * 90}>
                  <button
                    type="button"
                    onClick={() => setActiveCuisine(cuisine)}
                    className="group relative aspect-[3/4] overflow-hidden rounded-sm border border-light-outline-variant block text-left w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary hover:-translate-y-1 transition-transform duration-300"
                  >
                    <EditorialImage
                      src={cuisine.image}
                      alt={cuisine.alt}
                      fallbackTitle={cuisine.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-light-primary via-light-primary/70 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-gutter-lg flex flex-col gap-gutter-xs transition-transform duration-300 group-hover:-translate-y-1">
                      <span className="font-label text-label-sm uppercase tracking-widest text-light-inverse-primary">
                        {cuisine.tableCount}
                      </span>
                      <h3 className="font-headline text-headline-md text-light-on-primary">
                        {cuisine.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-inverse-on-surface">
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

        {/* EXPERIENCES PAGE */}
        {activePage === 'experiences' && (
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
                  className={`h-full min-h-[inherit] group relative overflow-hidden rounded-sm border border-light-outline-variant text-left w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary`}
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
                    <span className="font-label text-label-sm uppercase text-light-inverse-primary">
                      {exp.kicker}
                    </span>
                    <h3
                      className={`font-headline text-light-on-primary ${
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
                      <p className="font-body text-body-md text-light-inverse-on-surface">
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

        {/* CHEF STORIES PAGE */}
        {activePage === 'chef-stories' && (
        <section
          id="chef-stories"
          className="bg-light-primary text-light-on-primary py-section overflow-hidden"
        >
          <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <ScrollReveal variant="scale-in" className="lg:col-span-5">
                <div className="overflow-hidden rounded-sm border border-light-on-primary-container/30">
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
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary-container">
                  BEHIND THE APRON
                </span>

                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary">
                    {CHEF_SPOTLIGHT.name}
                  </h2>
                  <p className="font-body text-title-lg text-light-inverse-primary">
                    {CHEF_SPOTLIGHT.role}
                  </p>
                </div>

                <p className="font-body text-body-lg text-light-inverse-on-surface text-pretty">
                  {CHEF_SPOTLIGHT.bio}
                </p>

                <blockquote className="py-gutter-md border-y border-light-on-primary-container/30">
                  <p className="font-headline text-headline-sm italic text-light-on-primary">
                    "{CHEF_SPOTLIGHT.quote}"
                  </p>
                </blockquote>

                <div className="bg-light-primary-container border border-light-on-primary-container/30 rounded-sm p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-light-secondary-container">
                      Signature Dish
                    </span>
                    <span className="font-body text-title-md text-light-on-primary">
                      {CHEF_SPOTLIGHT.signatureDish}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(CHEF_SPOTLIGHT.interview)}
                    className="shrink-0 inline-flex items-center gap-gutter-sm px-gutter-lg py-3 bg-light-secondary text-light-on-secondary rounded-sm uppercase tracking-widest hover:bg-light-on-primary hover:text-light-primary transition-colors duration-200 cursor-pointer group"
                  >
                    <span className="font-body text-label-lg">Read Chef's Story</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
        )}

        {/* FOOD JOURNAL PAGE */}
        {activePage === 'journal' && (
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
                onClick={() => setActiveArticle(featuredArticle)}
                className="self-start md:self-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-transparent text-light-primary rounded-sm border border-light-primary uppercase tracking-widest hover:bg-light-primary hover:text-light-on-primary transition-colors duration-200 cursor-pointer"
              >
                <span className="font-body text-label-lg">Explore All Stories</span>
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Featured Article */}
            <ScrollReveal variant="mask-up" className="lg:col-span-7">
              <article
                onClick={() => setActiveArticle(featuredArticle)}
                className="group flex flex-col bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden cursor-pointer hover:border-light-secondary transition-colors duration-200"
              >
                <div className="aspect-[16/9] overflow-hidden bg-light-surface-container-high">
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
                <div className="p-gutter-xl flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center gap-gutter-md">
                    <span className="font-label text-label-md uppercase text-light-secondary">
                      {featuredArticle.kicker}
                    </span>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      {featuredArticle.date} · {featuredArticle.readTime}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary group-hover:text-light-secondary transition-colors duration-200">
                    {featuredArticle.title}
                  </h3>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
                    <span className="font-body text-body-sm text-light-primary">
                      By {featuredArticle.author}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveArticle(featuredArticle);
                      }}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-lg uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors duration-200 cursor-pointer"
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
                    onClick={() => setActiveArticle(article)}
                    className={`group grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center cursor-pointer ${
                      idx < supportingArticles.length - 1
                        ? 'pb-gutter-lg border-b border-light-outline-variant'
                        : ''
                    }`}
                  >
                    <div className="sm:col-span-5 aspect-[4/3] overflow-hidden rounded-sm border border-light-outline-variant">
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

        {/* RECIPES PAGE */}
        {activePage === 'recipes' && (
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

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
              {RECIPES.map((recipe, idx) => (
                <ScrollReveal key={recipe.id} variant="mask-up" delay={idx * 90} className="h-full">
                  <article
                    onClick={() => setActiveRecipe(recipe)}
                    className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between h-full cursor-pointer hover:border-light-secondary hover:-translate-y-1 transition-[border-color,transform] duration-300"
                  >
                    <div>
                      <div className="aspect-[4/3] overflow-hidden">
                        <EditorialImage
                          src={recipe.image}
                          alt={recipe.alt}
                          fallbackTitle={recipe.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-zoom"
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md uppercase text-light-secondary tabular-nums">
                          {recipe.time} · {recipe.difficulty}
                        </span>
                        <h3 className="font-headline text-headline-sm text-light-primary">
                          {recipe.title}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {recipe.summary}
                        </p>
                      </div>
                    </div>
                    <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveRecipe(recipe);
                        }}
                        className="inline-flex items-center gap-gutter-xs font-body text-label-lg uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors duration-200 cursor-pointer"
                      >
                        <span>View Recipe</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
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

        {/* 10. WORDS FROM OUR FOOD LOVERS (CHEF STORIES PAGE) */}
        {activePage === 'chef-stories' && (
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
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl md:p-12">
                <div className="flex flex-col gap-gutter-lg">
                  <div className="flex items-center gap-1 text-light-secondary" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="font-headline text-headline-md text-light-primary italic max-w-4xl">
                    "{slide.quote}"
                  </p>
                  <div className="flex items-center gap-gutter-md pt-gutter-sm">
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

                <div className="flex items-center gap-gutter-sm mt-gutter-lg pt-gutter-md border-t border-light-outline-variant">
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
          onSelectRestaurant={(rest) => setActiveRestaurant(rest)}
          onReserve={(label) => handleOpenReservation(label)}
          onSelectArticle={(article) => setActiveArticle(article)}
          onSelectRecipe={(recipe) => setActiveRecipe(recipe)}
        />
        )}

        {/* 11. NEWSLETTER SECTION (ABOUT US PAGE) */}
        {activePage === 'about' && (
        <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section">
          <ScrollReveal variant="mask-up">
            <div className="bg-light-surface-container border border-light-outline-variant rounded-sm p-gutter-xl md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  Weekly Dispatch
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                  GOOD FOOD. GREAT STORIES. STRAIGHT TO YOUR INBOX.
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                  Receive our Sunday editorial letter featuring new restaurant openings, chef interviews, and seasonal kitchen recipes.
                </p>
              </div>

              <form
                onSubmit={handleNewsletterSubmit}
                className="lg:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-end gap-gutter-md"
              >
                <label className="flex flex-col gap-gutter-xs flex-1">
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                    Email address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 absolute left-3 text-light-on-surface-variant"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="you@thefoodjournal.com"
                      inputMode="email"
                      className="w-full pl-10 pr-gutter-md py-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
                    />
                  </div>
                </label>

                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 bg-light-primary text-light-on-primary rounded-sm border border-light-primary uppercase tracking-widest hover:bg-light-secondary hover:border-light-secondary transition-colors duration-200 cursor-pointer"
                >
                  <span className="font-body text-label-lg">Subscribe</span>
                </button>
              </form>

              {newsletterSubscribed && (
                <p className="lg:col-span-12 font-body text-body-sm text-light-secondary">
                  Thank you for subscribing. Your first Sunday edition of The Food Journal is on its way.
                </p>
              )}
            </div>
          </ScrollReveal>
        </section>
        )}
      </main>

      <Footer onOpenReservation={() => handleOpenReservation()} onNavigate={navigateTo} />

      {/* Back to Top Scroll Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 left-6 z-40 inline-flex items-center justify-center w-11 h-11 rounded-sm bg-light-primary/90 text-light-on-primary border border-light-outline-variant hover:bg-light-secondary hover:border-light-secondary transition-[opacity,transform,background-color] duration-300 cursor-pointer ${
          scrollY > 500
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Floating Reading Box Button */}
      <button
        type="button"
        onClick={() => setSavedDrawerOpen(true)}
        aria-label="Open saved reading box"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 h-11 px-4 rounded-sm bg-light-primary text-light-on-primary border border-light-on-primary-container/30 hover:bg-light-secondary hover:border-light-secondary transition-colors duration-200 cursor-pointer shadow-md"
      >
        <Bookmark className="w-4 h-4 text-light-secondary-container" aria-hidden="true" />
        <span className="font-label text-label-sm uppercase tracking-widest whitespace-nowrap">
          Saved
          {bookmarkedArticles.length + bookmarkedRecipes.length > 0 && (
            <span className="ml-1.5 tabular-nums text-light-secondary-container">
              ({bookmarkedArticles.length + bookmarkedRecipes.length})
            </span>
          )}
        </span>
      </button>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 right-6 z-50 bg-light-primary text-light-on-primary border border-light-secondary px-gutter-lg py-gutter-md rounded-sm flex items-center gap-gutter-md max-w-md"
        >
          <BookOpen className="w-5 h-5 text-light-secondary-container shrink-0" aria-hidden="true" />
          <span className="font-body text-body-sm">{toastMessage}</span>
        </div>
      )}

      {/* Interactive Modals */}
      <ReservationModal
        isOpen={reservationOpen}
        initialRestaurant={reservationRestaurant}
        onClose={() => setReservationOpen(false)}
        onConfirm={(msg) => showToast(msg)}
      />

      <RestaurantModal
        restaurant={activeRestaurant}
        onClose={() => setActiveRestaurant(null)}
        onReserve={(label) => handleOpenReservation(label)}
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
        onClose={() => setActiveArticle(null)}
      />

      <RecipeModal
        recipe={activeRecipe}
        isBookmarked={activeRecipe ? bookmarkedRecipes.includes(activeRecipe.id) : false}
        onToggleBookmark={toggleRecipeBookmark}
        onClose={() => setActiveRecipe(null)}
      />

      <SavedDrawer
        isOpen={savedDrawerOpen}
        bookmarkedArticles={bookmarkedArticles}
        bookmarkedRecipes={bookmarkedRecipes}
        onClose={() => setSavedDrawerOpen(false)}
        onSelectArticle={(article) => setActiveArticle(article)}
        onSelectRecipe={(recipe) => setActiveRecipe(recipe)}
        onRemoveArticle={toggleArticleBookmark}
        onRemoveRecipe={toggleRecipeBookmark}
      />
    </div>
  );
}
