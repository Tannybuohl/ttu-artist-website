import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  ARTIST_STATS,
  AppRoute,
  BANDLAB_COLLECTIONS_URL,
  BANDLAB_PROFILE_URL,
  BANDLAB_TRACKS_URL,
  PLATFORMS,
} from '../data/artistData';
import {CountUp} from '../components/CountUp';
import {Reveal} from '../components/Reveal';
import {Waveform} from '../components/Waveform';

interface ConnectPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function ConnectPage({onNavigate}: ConnectPageProps) {
  const handleRouteClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      {/* Section 1: Connect Header */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
            <div>
              <p className="hero-slam font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                CONNECT
              </p>
              <h1
                style={{animationDelay: '70ms'}}
                className="hero-slam mt-3 text-[clamp(2.25rem,8.5vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-[#EDF2F7]"
              >
                Connect &amp; Collab
              </h1>
              <p
                style={{animationDelay: '130ms'}}
                className="hero-slam mt-4 text-xl sm:text-2xl font-medium text-[#05D9E8]"
              >
                Send collabs!
              </p>
            </div>

            <div style={{animationDelay: '160ms'}} className="hero-slam">
              <Waveform
                bars={22}
                className="h-9 sm:h-10 max-w-full overflow-hidden"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: All 4 Platform Link Cards */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLATFORMS.map((item, idx) => {
              const hoverBorder =
                item.accent === 'pink'
                  ? 'hover:border-[#FF2A6D] hover:shadow-[0_12px_28px_rgba(255,42,109,0.16)]'
                  : item.accent === 'cyan'
                    ? 'hover:border-[#05D9E8] hover:shadow-[0_12px_28px_rgba(5,217,232,0.14)]'
                    : 'hover:border-[#EDF2F7]/65 hover:shadow-[0_12px_28px_rgba(126,153,179,0.12)]';

              const hoverText =
                item.accent === 'pink'
                  ? 'group-hover:text-[#FF2A6D]'
                  : item.accent === 'cyan'
                    ? 'group-hover:text-[#05D9E8]'
                    : 'group-hover:text-[#EDF2F7]';

              return (
                <Reveal key={item.platform} delayMs={idx * 50}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group border border-[#7E99B3]/25 bg-[#161E28]/70 hover:bg-[#1A2431] hover:-translate-y-0.5 ${hoverBorder} p-6 sm:p-8 flex flex-col justify-between min-h-[220px] sm:min-h-[260px] h-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3] tabular-nums">
                        0{idx + 1} / {item.platform}
                      </span>
                      <ArrowUpRight
                        className={`w-5 h-5 text-[#7E99B3] ${hoverText} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-3 mt-8">
                      <h2
                        className={`text-3xl font-bold tracking-tight text-[#EDF2F7] ${hoverText} transition-colors duration-150`}
                      >
                        {item.platform}
                      </h2>

                      <p className="font-mono text-xs text-[#05D9E8]">
                        {item.handle}
                      </p>

                      <div className="pt-3 border-t border-[#7E99B3]/20 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#7E99B3] tabular-nums">
                        {item.details.map((detail, index) => (
                          <span
                            key={detail}
                            className="inline-flex items-center gap-2.5"
                          >
                            <span className="text-[#EDF2F7]/90">{detail}</span>
                            {index < item.details.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="text-[#7E99B3]/40"
                              >
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Section 3: BandLab Profile Spotlight */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
          <div className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-10 space-y-8">
            <Reveal
              variant="left"
              className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-[#7E99B3]/20"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                  BANDLAB — VERIFIED
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#EDF2F7]">
                  bandlab.com/itsttu
                </h2>
              </div>

              <a
                href={BANDLAB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-pulse-accent inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-3 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base transition-colors duration-150 whitespace-nowrap"
              >
                <span>Open BandLab</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-[#7E99B3]/20 bg-[#121820]/60 divide-y md:divide-y-0 md:divide-x divide-[#7E99B3]/20">
              {ARTIST_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="px-6 py-5 flex items-baseline justify-between gap-4"
                >
                  <CountUp
                    value={stat.value}
                    className="text-2xl sm:text-3xl font-bold text-[#EDF2F7] tabular-nums"
                  />
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={BANDLAB_TRACKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#7E99B3]/35 hover:border-[#05D9E8] font-mono text-xs uppercase tracking-[0.16em] text-[#EDF2F7] hover:text-[#05D9E8] transition-colors duration-150"
              >
                <span>Tracks (266)</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={BANDLAB_COLLECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#7E99B3]/35 hover:border-[#05D9E8] font-mono text-xs uppercase tracking-[0.16em] text-[#EDF2F7] hover:text-[#05D9E8] transition-colors duration-150"
              >
                <span>Collections</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 4 & 5: TikTok & YouTube Detailed Spotlights */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <div className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                  TIKTOK
                </span>
                <span className="font-mono text-xs text-[#7E99B3] tabular-nums">
                  <CountUp value="253" /> followers · <CountUp value="914" />{' '}
                  likes
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#EDF2F7]">@iamthettu</h2>
              <blockquote className="text-base sm:text-lg leading-relaxed text-[#EDF2F7]/90 border border-[#7E99B3]/20 bg-[#121820]/60 p-5">
                BandLab @itsttu for full songs P.S I barley share a fraction of
                my songs on here
              </blockquote>
            </div>

            <a
              href="https://www.tiktok.com/@iamthettu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-6 py-3.5 border border-[#05D9E8]/60 hover:border-[#05D9E8] text-[#05D9E8] hover:bg-[#05D9E8]/10 font-semibold text-base transition-colors duration-150 self-start"
            >
              <span>Open TikTok (@iamthettu)</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                  YOUTUBE
                </span>
                <span className="font-mono text-xs text-[#7E99B3] tabular-nums">
                  1 video
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#EDF2F7]">@its_TTU</h2>
              <blockquote className="text-base sm:text-lg leading-relaxed text-[#EDF2F7]/90 border border-[#7E99B3]/20 bg-[#121820]/60 p-5">
                I make a few genres of music and also make motorcycle clips for
                tiktok. Im new to the technical side
              </blockquote>
              <div className="border border-[#7E99B3]/20 bg-[#121820]/80 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-base font-semibold text-[#EDF2F7]">
                  Shaken XTTU
                </span>
                <span className="font-mono text-xs text-[#05D9E8] tabular-nums">
                  3:33 · <CountUp value="12" /> views
                </span>
              </div>
            </div>

            <a
              href="https://www.youtube.com/@its_TTU"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-6 py-3.5 border border-[#FF2A6D]/60 hover:border-[#FF2A6D] text-[#FF2A6D] hover:bg-[#FF2A6D]/10 font-semibold text-base transition-colors duration-150 self-start"
            >
              <span>Open YouTube (@its_TTU)</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* Section 6: Instagram & Collab Navigation */}
      <section className="w-full">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <a
            href="https://www.instagram.com/t.t.u_mike"
            target="_blank"
            rel="noopener noreferrer"
            className="group lg:col-span-6 border border-[#7E99B3]/25 hover:border-[#05D9E8] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(5,217,232,0.12)] bg-[#161E28]/65 p-6 sm:p-8 flex items-center justify-between gap-4 transition-all duration-150"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                INSTAGRAM
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-bold text-[#EDF2F7] group-hover:text-[#05D9E8] transition-colors duration-150">
                t.t.u_mike
              </p>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-[#7E99B3] group-hover:text-[#05D9E8] shrink-0"
              aria-hidden="true"
            />
          </a>

          <div className="lg:col-span-6 border border-[#7E99B3]/25 bg-[#161E28]/50 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                VERONA, VA, USA
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#EDF2F7]">
                Send collabs!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#/music"
                onClick={(e) => handleRouteClick(e, '/music')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#7E99B3]/35 hover:border-[#FF2A6D] font-mono text-xs uppercase tracking-[0.16em] text-[#EDF2F7] hover:text-[#FF2A6D] transition-colors duration-150"
              >
                <span>Music</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#/collections"
                onClick={(e) => handleRouteClick(e, '/collections')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#7E99B3]/35 hover:border-[#05D9E8] font-mono text-xs uppercase tracking-[0.16em] text-[#EDF2F7] hover:text-[#05D9E8] transition-colors duration-150"
              >
                <span>Collections</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
