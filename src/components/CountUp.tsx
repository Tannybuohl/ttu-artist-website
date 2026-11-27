import {useEffect, useRef, useState} from 'react';
import {prefersReducedMotion} from '../hooks/useInView';

interface CountUpProps {
  value: string;
  durationMs?: number;
  className?: string;
}

function parseFormattedNumber(raw: string): {
  target: number;
  decimals: number;
  hasComma: boolean;
  suffix: string;
} | null {
  const trimmed = raw.trim();
  const match = trimmed.match(/^([0-9,]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return null;
  }
  const numPart = match[1];
  const suffix = match[2] ?? '';
  const hasComma = numPart.includes(',');
  const dotIdx = numPart.indexOf('.');
  const decimals = dotIdx >= 0 ? numPart.length - dotIdx - 1 : 0;
  const target = Number(numPart.replace(/,/g, ''));
  if (!Number.isFinite(target)) {
    return null;
  }
  return {target, decimals, hasComma, suffix};
}

function formatNumber(
  val: number,
  decimals: number,
  hasComma: boolean,
  suffix: string,
): string {
  const fixed = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
  if (!hasComma) {
    return `${fixed}${suffix}`;
  }
  const parts = fixed.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${parts.join('.')}${suffix}`;
}

export function CountUp({value, durationMs = 900, className = ''}: CountUpProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef<boolean>(false);
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    hasAnimatedRef.current = false;
    setDisplay(value);

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      return;
    }

    const parsed = parseFormattedNumber(value);
    if (!parsed) {
      return;
    }

    const node = spanRef.current;
    if (!node) {
      return;
    }

    let rafId = 0;
    const runAnimation = () => {
      if (hasAnimatedRef.current) {
        return;
      }
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parsed.target * eased;

        if (progress < 1) {
          setDisplay(
            formatNumber(
              current,
              parsed.decimals,
              parsed.hasComma,
              parsed.suffix,
            ),
          );
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          runAnimation();
        }
      },
      {threshold: 0.1},
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [value, durationMs]);

  return (
    <span ref={spanRef} className={className}>
      {display}
    </span>
  );
}
