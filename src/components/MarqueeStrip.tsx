const MARQUEE_SEGMENTS = [
  'TTU',
  'VERONA VA',
  'TRAP PUNK',
  'HIP-HOP',
  '266 TRACKS',
  '76.2K PLAYS',
] as const;

export function MarqueeStrip() {
  return (
    <div
      aria-hidden="true"
      className="marquee-wrap w-full overflow-hidden border-y border-[#7E99B3]/20 bg-[#161E28]/80 py-3.5 select-none"
    >
      <div className="marquee-track font-mono text-xs uppercase tracking-[0.22em]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {MARQUEE_SEGMENTS.map((segment, idx) => (
              <span
                key={`${dup}-${segment}-${idx}`}
                className="inline-flex items-center shrink-0"
              >
                <span
                  className={
                    idx % 3 === 0
                      ? 'text-[#EDF2F7] font-bold'
                      : idx % 3 === 1
                        ? 'text-[#05D9E8]'
                        : 'text-[#7E99B3]'
                  }
                >
                  {segment}
                </span>
                <span className="mx-5 text-[#FF2A6D]">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
