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
    <div className="w-full">
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-12 pt-14 pb-14 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[280px] border border-[#7E99B3]/25 bg-[#161E28] overflow-hidden">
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
                <div className="relative z-10 h-full p-7 flex flex-col justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#05D9E8]">
                    PLAYLIST
                  </span>
                  <Waveform bars={26} />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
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

                <h1 className="mt-4 text-5xl lg:text-7xl font-bold tracking-tight text-[#EDF2F7]">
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
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <span>Stream The Vault on BandLab</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-12 py-12 lg:py-16 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#EDF2F7]">
              Top Tracks
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums">
              The Vault — 14 tracks
            </span>
          </div>

          <div className="border border-[#7E99B3]/25 bg-[#161E28]/55">
            <div className="grid grid-cols-[64px_1fr_110px_80px] items-center px-8 py-4 border-b border-[#7E99B3]/20 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7E99B3]">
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
                  className="group grid grid-cols-[64px_1fr_110px_80px] items-center px-8 py-5 transition-colors duration-150 hover:bg-[#1C2634] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <span className="font-mono text-sm tracking-[0.12em] text-[#7E99B3] group-hover:text-[#FF2A6D] transition-colors duration-150 tabular-nums">
                    {track.rank}
                  </span>

                  <span className="flex items-center gap-3 min-w-0 pr-6">
                    <span className="text-lg font-semibold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150 truncate">
                      {track.title}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 text-[#7E99B3]/0 group-hover:text-[#FF2A6D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                      aria-hidden="true"
                    />
                  </span>

                  <span className="text-right font-mono text-sm lg:text-base text-[#7E99B3] group-hover:text-[#EDF2F7] transition-colors duration-150 tabular-nums">
                    {track.plays}
                  </span>

                  <span className="text-right font-mono text-sm text-[#05D9E8] tabular-nums">
                    {track.duration ?? ''}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="border border-[#7E99B3]/20 bg-[#161E28]/40 px-8 py-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
              The Vault — 14 tracks
            </span>
            <a
              href={BANDLAB_TRACKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#05D9E8] hover:text-[#FF2A6D] transition-colors duration-150 whitespace-nowrap"
            >
              <span>bandlab.com/itsttu/music/tracks</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
