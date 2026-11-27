import {useState} from 'react';
import {
  ARTIST_BIO,
  ARTIST_STATS,
  INFLUENCES,
  RAIN_IMAGE_SRC,
} from '../data/artistData';

export function AboutPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                ABOUT
              </p>
              <h1 className="mt-3 text-[clamp(2.75rem,10vw,4.5rem)] leading-[1.02] font-bold tracking-tight text-[#EDF2F7]">
                TTU
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
              <span className="text-[#FF2A6D]">TRAP PUNK / HIP-HOP</span>
              <span aria-hidden="true" className="text-[#7E99B3]/45">
                /
              </span>
              <span>Verona, VA, USA</span>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-stretch">
          <div className="lg:col-span-8 border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
              BIO
            </span>

            <blockquote className="text-lg sm:text-2xl lg:text-[28px] leading-[1.6] font-normal text-[#EDF2F7]">
              {ARTIST_BIO}
            </blockquote>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
                LOCATION
              </p>
              <p className="mt-3 text-2xl lg:text-3xl font-bold tracking-tight text-[#EDF2F7]">
                Verona, VA, USA
              </p>
            </div>

            <div className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
                GENRE
              </p>
              <p className="mt-3 text-xl font-bold tracking-tight text-[#FF2A6D]">
                TRAP PUNK / HIP-HOP
              </p>
            </div>

            <div className="relative flex-1 min-h-[180px] border border-[#7E99B3]/25 bg-[#161E28] overflow-hidden">
              {!imgFailed ? (
                <img
                  src={RAIN_IMAGE_SRC}
                  alt="Winter rain droplets streaked across dark glass reflecting distant red and cyan lights"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover opacity-70"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#1A2432] via-[#121820] to-[#1E1420]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#121820]/85 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#7E99B3]/20 bg-[#161E28]/60 divide-y md:divide-y-0 md:divide-x divide-[#7E99B3]/20">
            {ARTIST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="px-6 py-6 sm:px-8 sm:py-8 flex items-baseline justify-between gap-4"
              >
                <span className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#EDF2F7] tabular-nums">
                  {stat.value}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
            INFLUENCES
          </p>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {INFLUENCES.map((artist, index) => (
              <li
                key={artist}
                className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-8 flex flex-col justify-between min-h-[120px] sm:min-h-[140px]"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-[#05D9E8] tabular-nums">
                  0{index + 1}
                </span>
                <span className="text-2xl font-bold tracking-tight text-[#EDF2F7]">
                  {artist}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
