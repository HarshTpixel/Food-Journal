import { useEffect, useState } from 'react';

interface ScrollMetrics {
  scrollY: number;
  progress: number;
  activeSection: string;
}

const SECTION_IDS = [
  'tasting-belt',
  'dish-orbit',
  'menu-cards',
  'home',
  'about',
  'restaurants',
  'flavours',
  'experiences',
  'chef-stories',
  'journal',
  'recipes',
];

export function useScrollMetrics(): ScrollMetrics {
  const [metrics, setMetrics] = useState<ScrollMetrics>({
    scrollY: 0,
    progress: 0,
    activeSection: 'home',
  });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const y = window.scrollY || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      // Determine active section in viewport
      let active = 'home';
      const offset = y + 180;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          active = id;
        }
      }

      setMetrics({ scrollY: y, progress, activeSection: active });
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return metrics;
}
