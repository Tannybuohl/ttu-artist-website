import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {ARTIST_STATS, BANDLAB_TRACKS_URL} from '../data/artistData';
import {Waveform} from './Waveform';

const RAIN_IMAGE_SRC = '/src/assets/images/bleak_neon_rain_glass_1795805089756.jpg';

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative w-full border-b border-[#7E99B3]/20 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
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

              <h1 className="mt-6 text-[clamp(5.75rem,11.5vw,10.5rem)] font-bold leading-[0.86] tracking-[-0.045em] text-[#EDF2F7] select-none">
                TTU
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={BANDLAB_TRACKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
              >
                <span>Listen to Tracks</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={BANDLAB_TRACKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent border border-[#7E99B3]/40 hover:border-[#05D9E8] text-[#EDF2F7] hover:text-[#05D9E8] font-semibold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
              >
                <span>Send Collab / Connect</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <a
              href={BANDLAB_TRACKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full min-h-[340px] lg:min-h-full border border-[#7E99B3]/25 hover:border-[#FF2A6D]/70 bg-[#161E28] overflow-hidden flex flex-col justify-between p-7 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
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
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#05D9E8]">
                  FEATURED
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#7E99B3] group-hover:text-[#FF2A6D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                  aria-hidden="true"
                />
              </div>

              <div className="relative z-10 mt-14 space-y-5">
                <Waveform bars={28} />

                <div className="pt-4 border-t border-[#7E99B3]/25 flex items-baseline justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150">
                      Dividance
                    </h2>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3] tabular-nums">
                      6.49K plays
                    </p>
                  </div>
                  <span className="font-mono text-sm text-[#EDF2F7] tabular-nums">
                    3:39
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-3 border border-[#7E99B3]/20 bg-[#161E28]/60 divide-x divide-[#7E99B3]/20">
          {ARTIST_STATS.map((stat) => (
            <div key={stat.label} className="px-7 py-6 flex items-baseline justify-between gap-4">
              <span className="text-3xl lg:text-4xl font-bold tracking-tight text-[#EDF2F7] tabular-nums">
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
  );
}
