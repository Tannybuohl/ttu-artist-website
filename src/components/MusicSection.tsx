import {ArrowUpRight} from 'lucide-react';
import {BANDLAB_TRACKS_URL, TOP_TRACKS} from '../data/artistData';
import {Waveform} from './Waveform';

export function MusicSection() {
  return (
    <section
      id="music"
      className="w-full border-b border-[#7E99B3]/20 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-[#7E99B3]/20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
              MUSIC
            </p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight text-[#EDF2F7]">
              Top Tracks
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
            0 LP / 0 EP — no albums
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 border border-[#7E99B3]/20 bg-[#161E28]/50">
            <div className="grid grid-cols-[56px_1fr_110px_90px] px-6 py-3.5 border-b border-[#7E99B3]/20 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7E99B3]">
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
                  className="group grid grid-cols-[56px_1fr_110px_90px] items-center px-6 py-4 transition-colors duration-150 hover:bg-[#1C2634] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#05D9E8]"
                >
                  <span className="font-mono text-xs tracking-[0.12em] text-[#7E99B3] group-hover:text-[#FF2A6D] transition-colors duration-150 tabular-nums">
                    {track.rank}
                  </span>

                  <span className="flex items-center gap-3 min-w-0 pr-4">
                    <span className="text-base font-medium text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150 truncate">
                      {track.title}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 shrink-0 text-[#7E99B3]/0 group-hover:text-[#FF2A6D] transition-all duration-150"
                      aria-hidden="true"
                    />
                  </span>

                  <span className="text-right font-mono text-sm text-[#7E99B3] group-hover:text-[#EDF2F7] transition-colors duration-150 tabular-nums">
                    {track.plays}
                  </span>

                  <span className="text-right font-mono text-sm text-[#05D9E8] tabular-nums">
                    {track.duration ?? ''}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="border border-[#7E99B3]/25 bg-[#161E28] p-8 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#05D9E8]">
                    PLAYLIST
                  </span>
                  <Waveform bars={14} className="h-6" />
                </div>

                <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#EDF2F7]">
                  The Vault
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3]">
                  The Vault — 14-track playlist
                </p>
              </div>

              <a
                href={BANDLAB_TRACKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 w-full px-5 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
              >
                <span>Stream The Vault on BandLab</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="border border-[#7E99B3]/20 bg-[#161E28]/40 px-7 py-5 flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
                DISCOGRAPHY
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#EDF2F7]">
                0 LP / 0 EP — no albums
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
