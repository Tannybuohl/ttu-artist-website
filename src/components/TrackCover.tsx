import {useState} from 'react';

interface TrackCoverProps {
  src?: string;
  alt: string;
  rankLabel: string;
  className?: string;
  labelClassName?: string;
}

export function TrackCover({
  src,
  alt,
  rankLabel,
  className = 'w-12 h-12',
  labelClassName = 'text-xs',
}: TrackCoverProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        aria-hidden="true"
        className={`shrink-0 border border-[#7E99B3]/25 group-hover:border-[#FF2A6D]/70 group-hover:shadow-[0_0_16px_rgba(255,42,109,0.28)] bg-gradient-to-br from-[#19222E] via-[#121820] to-[#231422] flex items-center justify-center select-none transition-all duration-200 group-hover:scale-105 ${className}`}
      >
        <span
          className={`font-mono font-bold text-[#FF2A6D]/90 tabular-nums ${labelClassName}`}
        >
          {rankLabel}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 border border-[#7E99B3]/25 group-hover:border-[#FF2A6D]/80 group-hover:shadow-[0_0_16px_rgba(255,42,109,0.28)] bg-[#121820] overflow-hidden transition-all duration-200 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover block transition-transform duration-200 ease-out group-hover:scale-105"
      />
    </div>
  );
}
