import {useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  ARTIST_STATS,
  AppRoute,
  BANDLAB_TRACKS_URL,
  FEATURED_TRACK,
  INFLUENCES,
  RAIN_IMAGE_SRC,
  TOP_TRACKS,
} from '../data/artistData';
import {Waveform} from '../components/Waveform';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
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
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="md:col-span-7 flex flex-col justify-between gap-8 sm:gap-12 min-w-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#7E99B3]">
                  <span className="text-[#FF2A6D]">TRAP PUNK / HIP-HOP</span>
                  <span aria-hidden="true" className="text-[#7E99B3]/45">
                    /
                  </span>
                  <span>VERONA, VA, USA</span>
                  <span aria-hidden="true" className="text-[#7E99B3]/45">
                    /
                  </span>
                  <span className="text-[#05D9E8]">BandLab verified</span>
                </div>

                <h1 className="mt-5 sm:mt-6 text-[clamp(4.5rem,17vw,12rem)] font-bold leading-[0.86] tracking-[-0.045em] text-[#EDF2F7] select-none break-words">
                  TTU
                </h1>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href="#/music"
                  onClick={(e) => handleRouteClick(e, '/music')}
                  className="inline-flex items-center justify-center sm:justify-start gap-2.5 min-h-[44px] px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <span>Music</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#/connect"
                  onClick={(e) => handleRouteClick(e, '/connect')}
                  className="inline-flex items-center justify-center sm:justify-start gap-2.5 min-h-[44px] px-7 py-3.5 bg-transparent border border-[#7E99B3]/40 hover:border-[#05D9E8] text-[#EDF2F7] hover:text-[#05D9E8] font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <span>Connect</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BANDLAB_TRACKS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] hover:text-[#EDF2F7] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <span>BandLab Tracks</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5 flex min-w-0">
              <a
                href={FEATURED_TRACK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] border border-[#7E99B3]/25 hover:border-[#FF2A6D]/75 bg-[#161E28] overflow-hidden flex flex-col justify-between p-6 sm:p-8 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
              >
                {!imgFailed ? (
                  <img
                    src={RAIN_IMAGE_SRC}
                    alt="Winter rain droplets streaked across dark glass reflecting distant red and cyan lights"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#1A2432] via-[#121820] to-[#1E1420]"
                  />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121820] via-[#121820]/65 to-[#121820]/30"
                />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                    FEATURED
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7E99B3] group-hover:text-[#FF2A6D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative z-10 mt-10 sm:mt-14 space-y-5">
                  <Waveform bars={22} className="max-w-full overflow-hidden" />

                  <div className="pt-4 sm:pt-5 border-t border-[#7E99B3]/25 flex flex-wrap items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150">
                        {FEATURED_TRACK.title}
                      </h2>
                      <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3] tabular-nums">
                        <span>{FEATURED_TRACK.plays}</span>
                        <span aria-hidden="true" className="text-[#7E99B3]/45">
                          ·
                        </span>
                        <span>{FEATURED_TRACK.date}</span>
                      </div>
                    </div>

                    <span className="font-mono text-base text-[#EDF2F7] tabular-nums">
                      {FEATURED_TRACK.duration}
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 border border-[#7E99B3]/20 bg-[#161E28]/60 divide-y md:divide-y-0 md:divide-x divide-[#7E99B3]/20">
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
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-7 border border-[#7E99B3]/20 bg-[#161E28]/50 p-6 sm:p-8 flex flex-col justify-between gap-6 sm:gap-8 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#7E99B3]/20">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                  MUSIC
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#EDF2F7]">
                  Top Tracks
                </h2>
              </div>

              <a
                href="#/music"
                onClick={(e) => handleRouteClick(e, '/music')}
                className="inline-flex items-center gap-2 min-h-[44px] py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#05D9E8] hover:text-[#EDF2F7] transition-colors duration-150 whitespace-nowrap"
              >
                <span>All 8 Tracks</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="divide-y divide-[#7E99B3]/15">
              {TOP_TRACKS.slice(0, 4).map((track) => (
                <a
                  key={track.rank}
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col sm:grid sm:grid-cols-[44px_1fr_90px_70px] sm:items-center gap-1 sm:gap-0 min-h-[48px] py-3.5 hover:bg-[#1C2634] px-3 -mx-3 transition-colors duration-150"
                >
                  <div className="flex items-baseline gap-3 sm:contents">
                    <span className="font-mono text-xs text-[#7E99B3] group-hover:text-[#FF2A6D] tabular-nums shrink-0">
                      {track.rank}
                    </span>
                    <span className="text-base font-medium text-[#EDF2F7] group-hover:text-[#FF2A6D] sm:truncate sm:pr-3">
                      {track.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 pl-7 sm:pl-0 sm:contents">
                    <span className="sm:text-right font-mono text-xs text-[#7E99B3] tabular-nums">
                      {track.plays}
                    </span>
                    <span className="sm:text-right font-mono text-xs text-[#05D9E8] tabular-nums">
                      {track.duration ?? ''}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6 min-w-0">
            <a
              href="#/vault"
              onClick={(e) => handleRouteClick(e, '/vault')}
              className="group border border-[#7E99B3]/25 hover:border-[#FF2A6D] bg-[#161E28]/70 p-6 sm:p-8 flex flex-col justify-between gap-6 min-h-[140px] transition-colors duration-150"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                  THE VAULT
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#7E99B3] group-hover:text-[#FF2A6D] group-hover:translate-x-0.5 transition-all duration-150 shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150">
                  The Vault
                </h3>
                <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3]">
                  14 tracks · 0 LP / 0 EP — no albums
                </p>
              </div>
            </a>

            <a
              href="#/about"
              onClick={(e) => handleRouteClick(e, '/about')}
              className="group border border-[#7E99B3]/25 hover:border-[#05D9E8] bg-[#161E28]/70 p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 min-h-[140px] transition-colors duration-150"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
                  INFLUENCES
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#7E99B3] group-hover:text-[#05D9E8] group-hover:translate-x-0.5 transition-all duration-150 shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-base font-medium text-[#EDF2F7]">
                {INFLUENCES.map((artist, idx) => (
                  <span key={artist} className="inline-flex items-center gap-3">
                    <span>{artist}</span>
                    {idx < INFLUENCES.length - 1 && (
                      <span aria-hidden="true" className="text-[#7E99B3]/40">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
