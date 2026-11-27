interface WaveformProps {
  bars?: number;
  className?: string;
}

const HEIGHT_PATTERN = [
  32, 68, 48, 92, 56, 84, 38, 98, 62, 74, 42, 88, 52, 76, 36, 94, 60, 82, 44,
  70, 50, 90, 40, 64,
];

export function Waveform({bars = 24, className = ''}: WaveformProps) {
  const items = Array.from({length: bars}, (_, index) => {
    const heightPercent = HEIGHT_PATTERN[index % HEIGHT_PATTERN.length];
    const duration = 1.1 + (index % 5) * 0.22;
    const delay = (index % 7) * 0.14;
    const isPink = index % 4 === 0;
    const isCyan = index % 9 === 5;

    return {
      index,
      heightPercent,
      duration,
      delay,
      colorClass: isPink
        ? 'bg-[#FF2A6D]'
        : isCyan
          ? 'bg-[#05D9E8]/80'
          : 'bg-[#7E99B3]/60',
    };
  });

  return (
    <div
      aria-hidden="true"
      className={`flex items-end gap-[3px] h-10 select-none ${className}`}
    >
      {items.map((bar) => (
        <span
          key={bar.index}
          className={`waveform-bar w-[3px] rounded-xs ${bar.colorClass}`}
          style={{
            height: `${bar.heightPercent}%`,
            animationDuration: `${bar.duration}s`,
            animationDelay: `${bar.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
