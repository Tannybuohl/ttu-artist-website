import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  BANDLAB_COLLECTIONS_URL,
  COLLECTION_TRACK_COVERS,
  JG_COLLECTION_URL,
  JG_COLLECTION_TRACKS,
  ME_COLLECTION_TRACKS,
  ME_COLLECTION_URL,
} from '../data/artistData';
import {CountUp} from '../components/CountUp';
import {Reveal} from '../components/Reveal';
import {TrackCover} from '../components/TrackCover';
import {Waveform} from '../components/Waveform';

export function CollectionsPage() {
  const [activeJump, setActiveJump] = useState<'all' | 'me' | 'jg'>('all');

  const scrollToSection = (id: string, filterKey: 'me' | 'jg') => {
    setActiveJump(filterKey);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      {/* Section 1: Collections Header */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-20 lg:pb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            <div className="min-w-0">
              <p className="hero-slam font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                COLLECTIONS
              </p>
              <h1
                style={{animationDelay: '70ms'}}
                className="hero-slam mt-3 text-[clamp(2.5rem,9vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-[#EDF2F7]"
              >
                Collections
              </h1>
              <div
                style={{animationDelay: '130ms'}}
                className="hero-slam mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums"
              >
                <span className="text-[#05D9E8]">me (41 tracks)</span>
                <span aria-hidden="true" className="text-[#7E99B3]/45">
                  /
                </span>
                <span>jg (4 tracks)</span>
                <span aria-hidden="true" className="text-[#7E99B3]/45">
                  /
                </span>
                <span>b. (empty)</span>
                <span aria-hidden="true" className="text-[#7E99B3]/45">
                  /
                </span>
                <span>🔥 (empty)</span>
              </div>
            </div>

            <div
              style={{animationDelay: '160ms'}}
              className="hero-slam flex items-center gap-6 shrink-0"
            >
              <Waveform bars={20} className="hidden lg:flex h-9" />
              <a
                href={BANDLAB_COLLECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-pulse-accent inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
              >
                <span>All Collections on BandLab</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Collections Overview Index */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
          <Reveal
            variant="left"
            className="flex flex-wrap items-center justify-between gap-4 pb-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
              BANDLAB COLLECTIONS
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveJump('all')}
                className={`min-h-[44px] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] border transition-colors duration-150 ${
                  activeJump === 'all'
                    ? 'border-[#FF2A6D] text-[#EDF2F7] bg-[#161E28]'
                    : 'border-[#7E99B3]/25 text-[#7E99B3] hover:text-[#EDF2F7]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection-me', 'me')}
                className={`min-h-[44px] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] border transition-colors duration-150 ${
                  activeJump === 'me'
                    ? 'border-[#FF2A6D] text-[#EDF2F7] bg-[#161E28]'
                    : 'border-[#7E99B3]/25 text-[#7E99B3] hover:text-[#EDF2F7]'
                }`}
              >
                me (41)
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('collection-jg', 'jg')}
                className={`min-h-[44px] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] border transition-colors duration-150 ${
                  activeJump === 'jg'
                    ? 'border-[#05D9E8] text-[#EDF2F7] bg-[#161E28]'
                    : 'border-[#7E99B3]/25 text-[#7E99B3] hover:text-[#EDF2F7]'
                }`}
              >
                jg (4)
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Reveal delayMs={0}>
              <a
                href={ME_COLLECTION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#7E99B3]/25 hover:border-[#FF2A6D] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(255,42,109,0.14)] bg-[#161E28]/75 p-6 sm:p-7 flex flex-col justify-between min-h-[160px] h-full transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF2A6D]">
                    01 / COLLECTION
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7E99B3] group-hover:text-[#FF2A6D] transition-colors duration-150 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <h2 className="text-3xl font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150">
                    me
                  </h2>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3] tabular-nums">
                    <CountUp value="41" /> tracks
                  </p>
                </div>
              </a>
            </Reveal>

            <Reveal delayMs={50}>
              <a
                href={JG_COLLECTION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#7E99B3]/25 hover:border-[#05D9E8] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(5,217,232,0.12)] bg-[#161E28]/75 p-6 sm:p-7 flex flex-col justify-between min-h-[160px] h-full transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#05D9E8]">
                    02 / COLLECTION
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7E99B3] group-hover:text-[#05D9E8] transition-colors duration-150 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <h2 className="text-3xl font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#05D9E8] transition-colors duration-150">
                    jg
                  </h2>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3] tabular-nums">
                    <CountUp value="4" /> tracks
                  </p>
                </div>
              </a>
            </Reveal>

            <Reveal delayMs={100}>
              <a
                href={BANDLAB_COLLECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#7E99B3]/20 hover:border-[#7E99B3]/55 hover:-translate-y-0.5 bg-[#161E28]/40 p-6 sm:p-7 flex flex-col justify-between min-h-[160px] h-full transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                    03 / COLLECTION
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7E99B3]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <h2 className="text-3xl font-bold tracking-tight text-[#EDF2F7]">
                    b.
                  </h2>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3]">
                    Empty
                  </p>
                </div>
              </a>
            </Reveal>

            <Reveal delayMs={150}>
              <a
                href={BANDLAB_COLLECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#7E99B3]/20 hover:border-[#7E99B3]/55 hover:-translate-y-0.5 bg-[#161E28]/40 p-6 sm:p-7 flex flex-col justify-between min-h-[160px] h-full transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                    04 / COLLECTION
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7E99B3]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <h2 className="text-3xl font-bold tracking-tight text-[#EDF2F7]">
                    🔥
                  </h2>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3]">
                    Empty
                  </p>
                </div>
              </a>
            </Reveal>
          </div>
        </Reveal>
      </section>

      {/* Section 3 & 4: me Collection (41 tracks) */}
      <section
        id="collection-me"
        className="w-full border-b border-[#7E99B3]/20 scroll-mt-16"
      >
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-8">
          <Reveal
            variant="left"
            className="border border-[#7E99B3]/25 bg-[#161E28]/70 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                COLLECTION 01
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-[#EDF2F7]">
                me
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums">
                41 tracks · BandLab Collection
              </p>
            </div>

            <a
              href={ME_COLLECTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-6 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
            >
              <span>Open me on BandLab</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ME_COLLECTION_TRACKS.map((title, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              const coverUrl = COLLECTION_TRACK_COVERS[title];
              return (
                <Reveal key={`${num}-${title}`} delayMs={(idx % 9) * 35}>
                  <a
                    href={ME_COLLECTION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border border-[#7E99B3]/20 hover:border-[#FF2A6D] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(255,42,109,0.14)] bg-[#161E28]/55 hover:bg-[#1C2634] p-5 sm:p-6 min-h-[104px] h-full flex flex-col justify-between gap-4 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <TrackCover
                          src={coverUrl}
                          alt={`${title} cover art`}
                          rankLabel={num}
                          className="w-11 h-11"
                        />
                        <span className="font-mono text-xs tracking-[0.16em] text-[#7E99B3] group-hover:text-[#FF2A6D] tabular-nums transition-colors duration-150">
                          {num}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#7E99B3]/60 group-hover:text-[#FF2A6D] transition-colors duration-150 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-base sm:text-lg font-semibold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150 break-words">
                      {title}
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Section 5: jg Collection (4 tracks) */}
      <section
        id="collection-jg"
        className="w-full border-b border-[#7E99B3]/20 scroll-mt-16"
      >
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-8">
          <Reveal
            variant="left"
            className="border border-[#7E99B3]/25 bg-[#161E28]/70 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                COLLECTION 02
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-[#EDF2F7]">
                jg
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums">
                4 tracks · BandLab Collection
              </p>
            </div>

            <a
              href={JG_COLLECTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-6 py-3.5 border border-[#05D9E8]/60 hover:border-[#05D9E8] text-[#05D9E8] hover:bg-[#05D9E8]/10 font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
            >
              <span>Open jg on BandLab</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="border border-[#7E99B3]/25 bg-[#161E28]/55 divide-y divide-[#7E99B3]/15">
            {JG_COLLECTION_TRACKS.map((track, idx) => (
              <Reveal key={track.title} delayMs={idx * 45}>
                <a
                  href={JG_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 md:grid md:grid-cols-[64px_1fr_90px] md:items-center md:gap-0 min-h-[56px] px-4 py-4 sm:px-8 sm:py-5 hover:bg-[#1C2634] hover:-translate-y-0.5 transition-all duration-150"
                >
                  <div className="flex items-baseline gap-3 md:contents">
                    <span className="font-mono text-sm text-[#7E99B3] group-hover:text-[#05D9E8] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="text-base sm:text-lg font-semibold text-[#EDF2F7] group-hover:text-[#05D9E8] break-words transition-colors duration-150">
                        {track.title}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#7E99B3]/70 group-hover:text-[#05D9E8] shrink-0"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <span className="pl-7 md:pl-0 md:text-right font-mono text-sm text-[#05D9E8] tabular-nums">
                    {track.duration}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Section 6: Empty Collections & BandLab Collections CTA */}
      <section className="w-full">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 border border-[#7E99B3]/20 bg-[#161E28]/50 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
              EMPTY COLLECTIONS
            </span>
            <p className="text-lg font-medium text-[#EDF2F7]">
              b. and 🔥 collections exist on BandLab and are currently empty.
            </p>
          </div>

          <a
            href={BANDLAB_COLLECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group lg:col-span-5 border border-[#7E99B3]/25 hover:border-[#FF2A6D] hover:-translate-y-0.5 bg-[#161E28]/70 p-6 sm:p-8 min-h-[120px] flex items-center justify-between gap-4 transition-all duration-150"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#05D9E8]">
                BANDLAB
              </p>
              <p className="mt-2 text-xl sm:text-2xl font-bold text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150">
                View All Collections
              </p>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-[#7E99B3] group-hover:text-[#FF2A6D] shrink-0"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </section>
    </div>
  );
}
