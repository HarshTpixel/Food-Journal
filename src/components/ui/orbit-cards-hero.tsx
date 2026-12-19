import * as React from 'react';
import { ArrowRight, Sparkles, Utensils } from 'lucide-react';
import { LiquidRevealSurface } from '../LiquidRevealSurface';

export interface OrbitTileItem {
  id: string;
  kind: 'photo' | 'glass';
  kicker: string;
  title: string;
  meta: string;
  image?: string;
  alt?: string;
  onSelect?: () => void;
}

export interface OrbitFloatingNote {
  kicker: string;
  title: string;
  detail: string;
  onClick?: () => void;
}

export interface OrbitCardsHeroProps {
  id?: string;
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  headlineTail: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  portraitImage: string;
  portraitAlt: string;
  portraitCaption: string;
  badgeText?: string;
  tiles: OrbitTileItem[];
  leftNote: OrbitFloatingNote;
  rightNote: OrbitFloatingNote;
  /** Seconds per full 360deg rotation of the 3D ring. */
  ringSpeed?: number;
  parallaxStyle?: React.CSSProperties;
}

const CSS = `
@keyframes ocfBlurIn {
  0% {
    opacity: 0;
    filter: blur(12px);
    transform: translateY(18px);
  }
  100% {
    opacity: 1;
    filter: blur(0px);
    transform: translateY(0px);
  }
}
@keyframes ocfRingSpin {
  0% {
    transform: rotateX(-11deg) rotateY(0deg);
  }
  100% {
    transform: rotateX(-11deg) rotateY(360deg);
  }
}
@keyframes ocfBadgeSpin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes ocfLineDraw {
  0% {
    stroke-dashoffset: 180;
    opacity: 0;
  }
  100% {
    stroke-dashoffset: 0;
    opacity: 0.72;
  }
}
.ocf-blur-1 { animation: ocfBlurIn 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both; }
.ocf-blur-2 { animation: ocfBlurIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.14s both; }
.ocf-blur-3 { animation: ocfBlurIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.24s both; }
.ocf-blur-4 { animation: ocfBlurIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.34s both; }

.ocf-stage {
  perspective: 1400px;
  transform-style: preserve-3d;
}
.ocf-ring {
  transform-style: preserve-3d;
  animation: ocfRingSpin var(--ocf-speed, 38s) linear infinite;
}
.ocf-stage:hover .ocf-ring,
.ocf-stage:focus-within .ocf-ring {
  animation-play-state: paused;
}
.ocf-tile {
  backface-visibility: visible;
  transform-style: preserve-3d;
}
.ocf-badge-rot {
  animation: ocfBadgeSpin 26s linear infinite;
}
.ocf-conn-path {
  stroke-dasharray: 180;
  animation: ocfLineDraw 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.55s both;
}

@media (prefers-reduced-motion: reduce) {
  .ocf-blur-1, .ocf-blur-2, .ocf-blur-3, .ocf-blur-4 {
    animation: none !important;
    opacity: 1 !important;
    filter: none !important;
    transform: none !important;
  }
  .ocf-ring, .ocf-badge-rot {
    animation: none !important;
  }
  .ocf-conn-path {
    animation: none !important;
    stroke-dashoffset: 0 !important;
  }
}
`;

export const OrbitCardsHero = React.forwardRef<HTMLElement, OrbitCardsHeroProps>(
  function OrbitCardsHero(
    {
      id = 'home',
      eyebrow,
      headlineLead,
      headlineAccent,
      headlineTail,
      subtitle,
      primaryCtaLabel,
      primaryCtaHref,
      secondaryCtaLabel,
      secondaryCtaHref,
      portraitImage,
      portraitAlt,
      portraitCaption,
      badgeText = 'THE FOOD JOURNAL • ISSUE 14 • CURATED TABLE GUIDE • ',
      tiles,
      leftNote,
      rightNote,
      ringSpeed = 38,
      parallaxStyle,
    },
    ref
  ) {
    const [brokenTiles, setBrokenTiles] = React.useState<Record<string, boolean>>({});
    const [radiusPx, setRadiusPx] = React.useState(340);
    const stageRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      const updateRadius = () => {
        const w = window.innerWidth;
        if (w < 480) setRadiusPx(165);
        else if (w < 768) setRadiusPx(235);
        else if (w < 1024) setRadiusPx(290);
        else setRadiusPx(345);
      };
      updateRadius();
      window.addEventListener('resize', updateRadius, { passive: true });
      return () => window.removeEventListener('resize', updateRadius);
    }, []);

    const tileCount = tiles.length || 1;

    return (
      <section
        ref={ref}
        id={id}
        aria-label="The Food Journal Showcase"
        className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant py-14 md:py-20 lg:py-24"
      >
        <style>{CSS}</style>

        {/* Ambient Warm Editorial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_58%,rgba(155,68,40,0.09),transparent_72%)]"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md md:px-page-margin">
          {/* Top Editorial Serif Headline Block */}
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-gutter-md">
            <span className="ocf-blur-1 font-label text-label-md uppercase tracking-widest text-light-secondary">
              {eyebrow}
            </span>

            <h1 className="ocf-blur-2 font-headline text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[0.98] tracking-tight text-light-primary text-balance">
              {headlineLead}{' '}
              <em className="italic font-medium text-light-secondary">{headlineAccent}</em>{' '}
              {headlineTail}
            </h1>

            <p className="ocf-blur-3 font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {subtitle}
            </p>

            {/* Existing Homepage Primary & Secondary CTAs */}
            <div className="ocf-blur-4 flex flex-wrap items-center justify-center gap-gutter-md pt-1">
              <a
                href={primaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 bg-light-primary text-light-on-primary rounded-sm border border-light-primary font-body text-label-lg uppercase tracking-widest hover:bg-light-secondary hover:border-light-secondary transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 bg-light-surface-container-lowest text-light-primary rounded-sm border border-light-outline-variant font-body text-label-lg uppercase tracking-widest hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{secondaryCtaLabel}</span>
              </a>
            </div>
          </div>

          {/* Centerpiece Portrait + 3D Spinning Ring of Curved Glass Cards & Photo Tiles */}
          <div
            ref={stageRef}
            className="ocf-stage relative mt-10 md:mt-14 h-[430px] sm:h-[470px] lg:h-[510px] flex items-center justify-center select-none"
            style={{ '--ocf-speed': `${ringSpeed}s` } as React.CSSProperties}
          >
            {/* Left Floating Editorial Note Card + SVG Connector */}
            <div
              style={{ transform: 'translateZ(380px)' }}
              className="hidden lg:block absolute left-2 xl:left-6 top-8 w-56"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 180 70"
                className="ocf-conn-path pointer-events-none absolute -right-24 top-12 w-28 h-14 text-light-secondary"
                fill="none"
              >
                <path
                  d="M2 10 C 60 10, 110 28, 174 58"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <circle cx="174" cy="58" r="3" fill="currentColor" />
              </svg>
              <button
                type="button"
                onClick={leftNote.onClick}
                className="w-full text-left p-4 rounded-md bg-light-surface-container-lowest/88 backdrop-blur-md border border-light-outline-variant shadow-sm hover:border-light-secondary transition-colors cursor-pointer"
              >
                <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary block">
                  {leftNote.kicker}
                </span>
                <p className="font-headline text-title-lg text-light-primary mt-1 leading-snug">
                  {leftNote.title}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  {leftNote.detail}
                </p>
              </button>
            </div>

            {/* Right Floating Editorial Note Card + SVG Connector */}
            <div
              style={{ transform: 'translateZ(380px)' }}
              className="hidden lg:block absolute right-2 xl:right-6 bottom-8 w-60"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 180 70"
                className="ocf-conn-path pointer-events-none absolute -left-24 -top-6 w-28 h-14 text-light-secondary"
                fill="none"
              >
                <path
                  d="M178 60 C 120 58, 70 36, 8 10"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <circle cx="8" cy="10" r="3" fill="currentColor" />
              </svg>
              <button
                type="button"
                onClick={rightNote.onClick}
                className="w-full text-left p-4 rounded-md bg-light-surface-container-lowest/88 backdrop-blur-md border border-light-outline-variant shadow-sm hover:border-light-secondary transition-colors cursor-pointer"
              >
                <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary block">
                  {rightNote.kicker}
                </span>
                <p className="font-headline text-title-lg text-light-primary mt-1 leading-snug">
                  {rightNote.title}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  {rightNote.detail}
                </p>
              </button>
            </div>

            {/* Slowly Rotating Circular Editorial Stamp Badge */}
            <div
              aria-hidden="true"
              style={{ transform: 'translateZ(380px)' }}
              className="hidden md:flex absolute right-[15%] lg:right-[24%] top-0 w-24 h-24 items-center justify-center pointer-events-none"
            >
              <svg viewBox="0 0 100 100" className="ocf-badge-rot w-full h-full text-light-primary/75">
                <defs>
                  <path
                    id="ocf-seal-path"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="8.4"
                  fontWeight="600"
                  letterSpacing="2.1"
                  className="font-label uppercase"
                >
                  <textPath href="#ocf-seal-path">{badgeText}</textPath>
                </text>
              </svg>
              <Sparkles className="w-4 h-4 text-light-secondary absolute" />
            </div>

            {/* Central Framed Gourmet Portrait gently recessed inside the 3D Orbit Cylinder */}
            <div
              style={{
                ...(parallaxStyle ?? {}),
                transform: `${parallaxStyle?.transform ? `${parallaxStyle.transform} ` : ''}translateZ(-10px)`,
              }}
              className="relative w-[138px] sm:w-[158px] md:w-[172px] aspect-[3/4] rounded-t-[90px] rounded-b-lg overflow-hidden border border-light-outline-variant/60 bg-light-surface-container shadow-sm"
            >
              <LiquidRevealSurface
                src={portraitImage}
                alt={portraitAlt}
                fallbackTitle="The Food Journal"
                revealRadius={85}
                ambientIdle
                veilTone="silver"
                className="w-full h-full"
                imageClassName="w-full h-full object-cover object-center opacity-85"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/70 via-black/25 to-transparent text-center">
                <span className="font-label text-[8.5px] uppercase tracking-widest text-white/95 block">
                  {portraitCaption}
                </span>
              </div>
            </div>

            {/* 3D Spinning Ring of Curved Glass Cards & Photo Tiles */}
            <div
              aria-label="Orbiting culinary highlights"
              className="ocf-ring pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {tiles.map((tile, idx) => {
                const angle = (360 / tileCount) * idx;
                const isBroken = !!brokenTiles[tile.id];

                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={tile.onSelect}
                    aria-label={`${tile.title} — ${tile.meta}`}
                    style={{
                      transform: `rotateY(${angle}deg) translateZ(${radiusPx}px)`,
                    }}
                    className={`ocf-tile pointer-events-auto absolute w-28 sm:w-32 md:w-36 h-36 sm:h-40 md:h-44 rounded-lg overflow-hidden text-left transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary ${
                      tile.kind === 'photo'
                        ? 'border border-white/80 bg-light-surface-container-high shadow-xl'
                        : 'border border-light-outline-variant/90 bg-light-surface-container-lowest/92 backdrop-blur-md p-3 flex flex-col justify-between shadow-xl'
                    }`}
                  >
                    {tile.kind === 'photo' ? (
                      <>
                        {tile.image && !isBroken ? (
                          <img
                            src={tile.image}
                            alt={tile.alt ?? tile.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenTiles((prev) => ({ ...prev, [tile.id]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 p-2 text-center bg-gradient-to-br from-light-surface-container-low via-light-surface-variant to-light-surface-container">
                            <Utensils className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                            <span className="font-headline text-sm text-light-primary leading-tight">
                              {tile.title}
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                          <span className="font-label text-[9px] uppercase tracking-wider text-amber-200 block truncate">
                            {tile.kicker}
                          </span>
                          <span className="font-headline text-sm font-semibold leading-tight block truncate">
                            {tile.title}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <span className="font-label text-[9px] uppercase tracking-wider text-light-secondary block truncate">
                            {tile.kicker}
                          </span>
                          <p className="font-headline text-base text-light-primary leading-snug mt-1 line-clamp-2">
                            {tile.title}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-light-outline-variant/60 flex items-center justify-between gap-1">
                          <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                            {tile.meta}
                          </span>
                          <ArrowRight className="w-3 h-3 text-light-secondary shrink-0" aria-hidden="true" />
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet Summary Cards for the two Floating Notes */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:hidden">
            <button
              type="button"
              onClick={leftNote.onClick}
              className="text-left p-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary transition-colors cursor-pointer"
            >
              <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary block">
                {leftNote.kicker}
              </span>
              <p className="font-headline text-title-lg text-light-primary mt-0.5">
                {leftNote.title}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                {leftNote.detail}
              </p>
            </button>

            <button
              type="button"
              onClick={rightNote.onClick}
              className="text-left p-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary transition-colors cursor-pointer"
            >
              <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary block">
                {rightNote.kicker}
              </span>
              <p className="font-headline text-title-lg text-light-primary mt-0.5">
                {rightNote.title}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                {rightNote.detail}
              </p>
            </button>
          </div>
        </div>
      </section>
    );
  }
);

export default OrbitCardsHero;
