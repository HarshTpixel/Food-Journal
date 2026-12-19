import { useEffect, useRef, useState } from 'react';
import { X, Bookmark } from 'lucide-react';
import type { JournalArticle } from '../data/journalData';
import { EditorialImage } from './EditorialImage';

interface ArticleModalProps {
  article: JournalArticle | null;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onClose: () => void;
}

export function ArticleModal({
  article,
  isBookmarked,
  onToggleBookmark,
  onClose,
}: ArticleModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [article]);

  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 bg-light-primary/75 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-sm max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Reading Progress Bar */}
        <div className="h-[2px] w-full bg-light-surface-container-high">
          <div
            className="h-full bg-light-secondary transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        {/* Sticky Modal Toolbar */}
        <div className="px-gutter-lg md:px-gutter-xl py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md bg-light-surface">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
            {article.kicker}
          </span>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border font-label text-label-sm uppercase tracking-wider transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                  : 'bg-light-surface-container-lowest text-light-primary border-light-outline-variant hover:border-light-secondary'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Long-Form Body */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="overflow-y-auto flex-1"
        >
          <div className="aspect-[16/9] overflow-hidden bg-light-surface-container-high">
            <EditorialImage
              src={article.image}
              alt={article.alt}
              fallbackTitle={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <article className="px-gutter-lg md:px-14 py-gutter-xl max-w-2xl mx-auto flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm border-b border-light-outline-variant pb-gutter-lg">
              <h2
                id="article-modal-title"
                className="font-headline text-display-md-mobile md:text-headline-lg text-light-primary text-balance"
              >
                {article.title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {article.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs font-label text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="text-light-primary">By {article.author}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-lg font-body text-body-lg leading-[1.8] text-light-on-surface">
              {article.paragraphs.map((para, index) => (
                <div key={index} className="flex flex-col gap-gutter-lg">
                  <p
                    className={
                      index === 0
                        ? 'first-letter:font-headline first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-light-primary'
                        : ''
                    }
                  >
                    {para}
                  </p>
                  {index === 1 && (
                    <blockquote className="py-gutter-md border-y border-light-outline-variant my-gutter-xs">
                      <p className="font-headline text-headline-sm md:text-headline-md italic text-light-primary text-balance">
                        "{article.pullQuote}"
                      </p>
                    </blockquote>
                  )}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
