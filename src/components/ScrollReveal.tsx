import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealVariant = 'fade-up' | 'mask-up' | 'slide-left' | 'slide-right' | 'scale-in';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
}

const VARIANT_HIDDEN: Record<RevealVariant, string> = {
  'fade-up': 'opacity-0 translate-y-10',
  'mask-up': 'opacity-0 translate-y-12 scale-[0.98]',
  'slide-left': 'opacity-0 -translate-x-10',
  'slide-right': 'opacity-0 translate-x-10',
  'scale-in': 'opacity-0 scale-[0.94] translate-y-6',
};

const VARIANT_VISIBLE: Record<RevealVariant, string> = {
  'fade-up': 'opacity-100 translate-y-0',
  'mask-up': 'opacity-100 translate-y-0 scale-100',
  'slide-left': 'opacity-100 translate-x-0',
  'slide-right': 'opacity-100 translate-x-0',
  'scale-in': 'opacity-100 scale-100 translate-y-0',
};

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 800,
  className = '',
  threshold = 0.12,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`scroll-reveal will-change-transform transition-[opacity,transform] ${
        visible ? VARIANT_VISIBLE[variant] : VARIANT_HIDDEN[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
