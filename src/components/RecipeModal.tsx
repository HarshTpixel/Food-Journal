import { useEffect, useState } from 'react';
import { X, Bookmark, Check } from 'lucide-react';
import type { Recipe } from '../data/journalData';
import { EditorialImage } from './EditorialImage';

interface RecipeModalProps {
  recipe: Recipe | null;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onClose: () => void;
}

function formatAmount(amount: number | null, scale: number): string {
  if (amount === null) return '';
  const scaled = amount * scale;
  if (Number.isInteger(scaled)) return String(scaled);
  return scaled.toFixed(1).replace(/\.0$/, '');
}

export function RecipeModal({
  recipe,
  isBookmarked,
  onToggleBookmark,
  onClose,
}: RecipeModalProps) {
  const [scale, setScale] = useState(1);
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  useEffect(() => {
    setScale(1);
    setCheckedItems(new Set());
  }, [recipe]);

  useEffect(() => {
    if (!recipe) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      className="fixed inset-0 z-50 bg-light-primary/75 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-sm max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header Bar */}
        <div className="px-gutter-lg md:px-gutter-xl py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md bg-light-surface">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary tabular-nums">
            Test Kitchen · {recipe.time} · {recipe.difficulty}
          </span>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onToggleBookmark(recipe.id)}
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
              aria-label="Close recipe"
              className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-light-outline-variant">
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-light-surface-container-high overflow-hidden">
              <EditorialImage
                src={recipe.image}
                alt={recipe.alt}
                fallbackTitle={recipe.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-center gap-gutter-sm bg-light-surface-container-low">
              <h2
                id="recipe-modal-title"
                className="font-headline text-headline-lg-mobile md:text-headline-md text-light-primary"
              >
                {recipe.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {recipe.summary}
              </p>
              <div className="pt-gutter-sm flex items-center gap-gutter-md flex-wrap">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Servings: <strong className="text-light-primary tabular-nums">{recipe.servingsBase * scale}</strong>
                </span>
                <div className="flex items-center gap-1 p-0.5 bg-light-surface-container-high rounded-sm">
                  {[0.5, 1, 2].map((factor) => (
                    <button
                      key={factor}
                      type="button"
                      onClick={() => setScale(factor)}
                      className={`px-2.5 py-1 rounded-sm font-label text-label-sm tabular-nums transition-colors cursor-pointer ${
                        scale === factor
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface hover:text-light-primary'
                      }`}
                    >
                      {factor === 0.5 ? '½×' : `${factor}×`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
            {/* Ingredients Checklist */}
            <div className="md:col-span-5 flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm text-light-primary border-b border-light-outline-variant pb-gutter-xs">
                Ingredients
              </h3>
              <ul className="flex flex-col gap-gutter-sm">
                {recipe.ingredients.map((ing, idx) => {
                  const checked = checkedItems.has(idx);
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() => toggleItem(idx)}
                        className="w-full text-left flex items-start gap-2.5 group cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-sm border shrink-0 flex items-center justify-center transition-colors ${
                            checked
                              ? 'bg-light-secondary border-light-secondary text-light-on-secondary'
                              : 'border-light-outline-variant bg-light-surface-container-lowest group-hover:border-light-secondary'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                        </span>
                        <span
                          className={`font-body text-body-sm transition-colors ${
                            checked ? 'line-through text-light-outline' : 'text-light-on-surface'
                          }`}
                        >
                          {ing.amount !== null && (
                            <strong className="tabular-nums text-light-primary mr-1">
                              {formatAmount(ing.amount, scale)} {ing.unit}
                            </strong>
                          )}
                          {ing.item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Method */}
            <div className="md:col-span-7 flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm text-light-primary border-b border-light-outline-variant pb-gutter-xs">
                Method
              </h3>
              <ol className="flex flex-col gap-gutter-md">
                {recipe.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-gutter-md">
                    <span className="font-label text-label-sm text-light-secondary tabular-nums pt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-gutter-sm p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary block mb-1">
                  Chef's Note
                </span>
                <p className="font-body text-body-sm italic text-light-on-surface-variant">
                  {recipe.chefNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
