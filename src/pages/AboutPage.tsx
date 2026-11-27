import {useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  ARTIST_BIO,
  ARTIST_STATS,
  AppRoute,
  COLLABS_AND_FEATURES,
  INFLUENCES,
  PLATFORMS,
  RAIN_IMAGE_SRC,
  TALENTS,
} from '../data/artistData';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const handleRouteClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      {/* Section 1: About Header */}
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
              <span aria-hidden="true" className="text-[#7E99B3]/45">
                /
              </span>
              <span className="text-[#05D9E8]">BandLab verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Bio Verbatim Quote Block */}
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

      {/* Section 3: Stats & Discography */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-6">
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

          <div className="border border-[#7E99B3]/20 bg-[#161E28]/45 px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
              0 LP / 0 EP — no albums
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#05D9E8]">
              Verona, VA, USA
            </span>
          </div>
        </div>
      </section>

      {/* Section 4: Talents */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
            TALENTS
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {TALENTS.map((talent, idx) => (
              <div
                key={talent}
                className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-8 flex flex-col justify-between min-h-[130px]"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-[#05D9E8] tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EDF2F7]">
                  {talent}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Influences (All 10) + Collabs & Features */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
              INFLUENCES
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {INFLUENCES.map((artist, index) => (
                <li
                  key={artist}
                  className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 flex flex-col justify-between min-h-[120px]"
                >
                  <span className="font-mono text-xs tracking-[0.16em] text-[#05D9E8] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xl font-bold tracking-tight text-[#EDF2F7]">
                    {artist}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
              COLLABS &amp; FEATURES
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COLLABS_AND_FEATURES.map((collab, idx) => (
                <div
                  key={collab}
                  className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 flex flex-col justify-between min-h-[120px]"
                >
                  <span className="font-mono text-xs tracking-[0.16em] text-[#FF2A6D] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-xl font-bold tracking-tight text-[#EDF2F7]">
                    {collab}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Platforms Strip */}
      <section className="w-full">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
              PLATFORMS
            </p>
            <a
              href="#/connect"
              onClick={(e) => handleRouteClick(e, '/connect')}
              className="inline-flex items-center gap-2 min-h-[44px] py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#FF2A6D] hover:text-[#EDF2F7] transition-colors duration-150"
            >
              <span>Connect &amp; Collab</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLATFORMS.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#7E99B3]/25 hover:border-[#05D9E8] bg-[#161E28]/65 p-6 flex flex-col justify-between min-h-[140px] transition-colors duration-150"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
                    {item.handle}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7E99B3] group-hover:text-[#05D9E8] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-6 text-2xl font-bold text-[#EDF2F7] group-hover:text-[#05D9E8] transition-colors duration-150">
                  {item.platform}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
