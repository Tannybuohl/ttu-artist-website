import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  ARTIST_STATS,
  AppRoute,
  BANDLAB_TRACKS_URL,
  TOP_TRACKS,
} from '../data/artistData';
import {Waveform} from '../components/Waveform';

interface MusicPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function MusicPage({onNavigate}: MusicPageProps) {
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
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                MUSIC
              </p>
              <h1 className="mt-3 text-[clamp(2.5rem,9vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-[#EDF2F7]">
                Top Tracks
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums">
                <span className="text-[#05D9E8]">0 LP / 0 EP — no albums</span>
                <span aria-hidden="true" className="text-[#7E99B3]/45">
                  /
                </span>
                <span>
                  {ARTIST_STATS[2].value} {ARTIST_STATS[2].label}
                </span>
                <span aria-hidden="true" className="text-[#7E99B3]/45">
                  /
                </span>
                <span>
                  {ARTIST_STATS[1].value} {ARTIST_STATS[1].label}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              <Waveform bars={20} className="hidden lg:flex h-9" />
              <a
                href={BANDLAB_TRACKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
              >
                <span>Listen on BandLab</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-16 space-y-8 sm:space-y-10">
          <div className="border border-[#7E99B3]/25 bg-[#161E28]/55">
            <div className="hidden md:grid md:grid-cols-[64px_1fr_180px_110px_80px] lg:grid-cols-[64px_1fr_200px_110px_80px] items-center px-6 lg:px-8 py-4 border-b border-[#7E99B3]/20 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7E99B3]">
              <span>RANK</span>
              <span>TRACK</span>
              <span>STREAMS</span>
              <span className="text-right">PLAYS</span>
              <span className="text-right">TIME</span>
            </div>

            <div className="divide-y divide-[#7E99B3]/15">
              {TOP_TRACKS.map((track) => (
                <a
                  key={track.rank}
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2.5 md:grid md:grid-cols-[64px_1fr_180px_110px_80px] lg:grid-cols-[64px_1fr_200px_110px_80px] md:items-center md:gap-0 min-h-[56px] px-4 py-4 sm:px-6 lg:px-8 sm:py-5 transition-colors duration-150 hover:bg-[#1C2634] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <div className="flex items-baseline justify-between gap-3 md:contents">
                    <div className="flex items-baseline gap-3 min-w-0 md:contents">
                      <span className="font-mono text-sm tracking-[0.12em] text-[#7E99B3] group-hover:text-[#FF2A6D] transition-colors duration-150 tabular-nums shrink-0">
                        {track.rank}
                      </span>

                      <span className="flex items-center gap-2.5 min-w-0 md:pr-6">
                        <span className="text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150 break-words">
                          {track.title}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 text-[#7E99B3] md:text-[#7E99B3]/0 group-hover:text-[#FF2A6D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden md:flex items-center pr-6"
                  >
                    <span className="w-full h-[3px] bg-[#7E99B3]/15 overflow-hidden">
                      <span
                        className="block h-full bg-[#FF2A6D]/75 group-hover:bg-[#FF2A6D] transition-colors duration-150"
                        style={{width: `${Math.round(track.playsRatio * 100)}%`}}
                      />
                    </span>
                  </span>

                  <div className="flex items-center justify-between gap-4 pl-7 md:pl-0 md:contents">
                    <div
                      aria-hidden="true"
                      className="flex-1 md:hidden h-[3px] bg-[#7E99B3]/15 overflow-hidden"
                    >
                      <span
                        className="block h-full bg-[#FF2A6D]/75"
                        style={{width: `${Math.round(track.playsRatio * 100)}%`}}
                      />
                    </div>

                    <div className="flex items-center gap-4 md:contents shrink-0">
                      <span className="md:text-right font-mono text-sm lg:text-base text-[#7E99B3] group-hover:text-[#EDF2F7] transition-colors duration-150 tabular-nums">
                        {track.plays}
                      </span>

                      {track.duration ? (
                        <span className="md:text-right font-mono text-sm text-[#05D9E8] tabular-nums">
                          {track.duration}
                        </span>
                      ) : (
                        <span className="hidden md:inline" />
                      )}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 border border-[#7E99B3]/20 bg-[#161E28]/50 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 sm:gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
                  DISCOGRAPHY
                </p>
                <p className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-[#EDF2F7]">
                  0 LP / 0 EP — no albums
                </p>
              </div>
              <a
                href={BANDLAB_TRACKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#05D9E8] hover:text-[#EDF2F7] transition-colors duration-150 whitespace-nowrap"
              >
                <span>BandLab</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <a
              href="#/vault"
              onClick={(e) => handleRouteClick(e, '/vault')}
              className="group lg:col-span-6 border border-[#7E99B3]/25 hover:border-[#FF2A6D] bg-[#161E28]/70 p-6 sm:p-8 min-h-[96px] flex items-center justify-between gap-6 transition-colors duration-150"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                  PLAYLIST
                </p>
                <p className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150">
                  The Vault — 14 tracks
                </p>
              </div>
              <ArrowRight
                className="w-5 h-5 text-[#7E99B3] group-hover:text-[#FF2A6D] group-hover:translate-x-1 transition-all duration-150 shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
