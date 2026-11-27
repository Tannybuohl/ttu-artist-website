import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  BANDLAB_TRACKS_URL,
  RAIN_IMAGE_SRC,
  TOP_TRACKS,
} from '../data/artistData';
import {Waveform} from '../components/Waveform';

export function VaultPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="md:col-span-5 min-w-0">
              <div className="relative h-full min-h-[240px] sm:min-h-[280px] border border-[#7E99B3]/25 bg-[#161E28] overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={RAIN_IMAGE_SRC}
                    alt="Winter rain droplets streaked across dark glass reflecting distant red and cyan lights"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover opacity-75"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#1A2432] via-[#121820] to-[#1E1420]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121820] via-[#121820]/45 to-transparent"
                />
                <div className="relative z-10 h-full min-h-[240px] sm:min-h-[280px] p-6 sm:p-7 flex flex-col justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                    PLAYLIST
                  </span>
                  <Waveform bars={22} className="max-w-full overflow-hidden" />
                </div>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col justify-between gap-8 py-1 sm:py-2 min-w-0">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                  <span className="text-[#FF2A6D]">THE VAULT</span>
                  <span aria-hidden="true" className="text-[#7E99B3]/45">
                    /
                  </span>
                  <span>14 tracks</span>
                  <span aria-hidden="true" className="text-[#7E99B3]/45">
                    /
                  </span>
                  <span className="text-[#05D9E8]">TTU</span>
                </div>

                <h1 className="mt-4 text-[clamp(2.5rem,9vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-[#EDF2F7]">
                  The Vault
                </h1>

                <p className="mt-4 font-mono text-sm uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums">
                  14 tracks · BandLab
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={BANDLAB_TRACKS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <span>Stream The Vault on BandLab</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-16 space-y-6 sm:space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#EDF2F7]">
              Top Tracks
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums">
              The Vault — 14 tracks
            </span>
          </div>

          <div className="border border-[#7E99B3]/25 bg-[#161E28]/55">
            <div className="hidden md:grid md:grid-cols-[64px_1fr_110px_80px] items-center px-6 lg:px-8 py-4 border-b border-[#7E99B3]/20 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7E99B3]">
              <span>#</span>
              <span>TRACK</span>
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
                  className="group flex flex-col gap-2 md:grid md:grid-cols-[64px_1fr_110px_80px] md:items-center md:gap-0 min-h-[56px] px-4 py-4 sm:px-6 lg:px-8 sm:py-5 transition-colors duration-150 hover:bg-[#1C2634] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <div className="flex items-baseline gap-3 min-w-0 md:contents">
                    <span className="font-mono text-sm tracking-[0.12em] text-[#7E99B3] group-hover:text-[#FF2A6D] transition-colors duration-150 tabular-nums shrink-0">
                      {track.rank}
                    </span>

                    <span className="flex items-center gap-2.5 min-w-0 md:pr-6">
                      <span className="text-base sm:text-lg font-semibold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150 break-words">
                        {track.title}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 text-[#7E99B3] md:text-[#7E99B3]/0 group-hover:text-[#FF2A6D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <div className="flex items-center gap-4 pl-7 md:pl-0 md:contents">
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
                </a>
              ))}
            </div>
          </div>

          <div className="border border-[#7E99B3]/20 bg-[#161E28]/40 px-5 sm:px-8 py-5 sm:py-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
              The Vault — 14 tracks
            </span>
            <a
              href={BANDLAB_TRACKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] py-2 font-mono text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#05D9E8] hover:text-[#FF2A6D] transition-colors duration-150 break-all sm:break-normal"
            >
              <span>bandlab.com/itsttu/music/tracks</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
