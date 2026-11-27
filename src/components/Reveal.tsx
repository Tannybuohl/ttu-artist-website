import {ReactNode} from 'react';
import {useInView} from '../hooks/useInView';

interface RevealProps {
  children: ReactNode;
  variant?: 'up' | 'left';
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const {ref, inView} = useInView();

  const hiddenClass =
    variant === 'left' ? 'reveal-hidden-left' : 'reveal-hidden-up';

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? {transitionDelay: `${delayMs}ms`} : undefined}
      className={`reveal-base ${inView ? 'reveal-visible' : hiddenClass} ${className}`}
    >
      {children}
    </div>
  );
}
