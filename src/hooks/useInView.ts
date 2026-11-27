import {useEffect, useRef, useState} from 'react';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useInView(options?: {
  rootMargin?: string;
  threshold?: number;
  safetyTimeoutMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return true;
    }
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      return true;
    }
    return false;
  });

  const rootMargin = options?.rootMargin ?? '0px 0px -40px 0px';
  const threshold = options?.threshold ?? 0.05;
  const safetyTimeoutMs = options?.safetyTimeoutMs ?? 900;

  useEffect(() => {
    if (inView) {
      return;
    }

    const node = ref.current;
    if (!node || !('IntersectionObserver' in window) || prefersReducedMotion()) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      {rootMargin, threshold},
    );

    observer.observe(node);

    // Safety fallback so content is never stuck hidden
    const timer = window.setTimeout(() => {
      setInView(true);
      observer.disconnect();
    }, safetyTimeoutMs);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [inView, rootMargin, threshold, safetyTimeoutMs]);

  return {ref, inView};
}
