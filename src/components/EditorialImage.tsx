import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  id?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  id,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        id={id}
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-light-primary-container via-light-primary to-light-secondary/80 text-light-on-primary p-6 text-center ${className}`}
      >
        <Utensils className="w-7 h-7 text-light-secondary-container" aria-hidden="true" />
        <span className="font-headline text-headline-sm tracking-wide">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      id={id}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
