import {useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  ARTIST_BIO,
  ARTIST_STATS,
  AppRoute,
  BANDLAB_TRACKS_URL,
  FEATURED_TRACK,
  INFLUENCES,
  PLATFORMS,
  TALENTS,
  TOP_TRACKS,
} from '../data/artistData';
import {CountUp} from '../components/CountUp';
import {MarqueeStrip} from '../components/MarqueeStrip';
import {Reveal} from '../components/Reveal';
import {TrackCover} from '../components/TrackCover';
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
      {/* Section 1: Hero (preserved layout with staggered slam & cover scale) */}
      <section className="w-full">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="md:col-span-7 flex flex-col justify-between gap-8 sm:gap-12 min-w-0">
              <div className="min-w-0">
                <div className="hero-slam flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#7E99B3]">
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

                <h1
                  style={{animationDelay: '80ms'}}
                  className="hero-slam mt-5 sm:mt-6 text-[clamp(4.5rem,17vw,12rem)] font-bold leading-[0.86] tracking-[-0.045em] text-[#EDF2F7] select-none break-words"
                >
                  TTU
                </h1>
              </div>

              <div
                style={{animationDelay: '160ms'}}
                className="hero-slam flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
              >
                <a
                  href="#/music"
                  onClick={(e) => handleRouteClick(e, '/music')}
                  className="neon-pulse-accent inline-flex items-center justify-center sm:justify-start gap-2.5 min-h-[44px] px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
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
                className="hero-cover-in group relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] border border-[#7E99B3]/25 hover:border-[#FF2A6D]/75 bg-[#161E28] overflow-hidden flex flex-col justify-between p-6 sm:p-8 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
              >
                {!imgFailed ? (
                  <img
                    src={FEATURED_TRACK.cover}
                    alt={`${FEATURED_TRACK.title} cover art`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-300 ease-out"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#1A2432] via-[#121820] to-[#231422] flex items-center justify-center"
                  >
                    <span className="font-mono text-7xl font-bold text-[#FF2A6D]/25 select-none">
                      01
                    </span>
                  </div>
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

          {/* Section 2: Stats Strip */}
          <div
            style={{animationDelay: '220ms'}}
            className="hero-slam mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 border border-[#7E99B3]/20 bg-[#161E28]/60 divide-y md:divide-y-0 md:divide-x divide-[#7E99B3]/20"
          >
            {ARTIST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="px-6 py-6 sm:px-8 sm:py-8 flex items-baseline justify-between gap-4"
              >
                <CountUp
                  value={stat.value}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#EDF2F7] tabular-nums"
                />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scrolling Bleak Neon Marquee Strip */}
      <MarqueeStrip />

      {/* Section 3: Featured Dividance Spotlight */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 border border-[#7E99B3]/25 bg-gradient-to-br from-[#19222E] via-[#121820] to-[#231422] p-8 sm:p-10 flex flex-col justify-between min-h-[240px]">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                  01 / FEATURED TRACK
                </span>
                <span className="font-mono text-xs text-[#7E99B3] tabular-nums">
                  {FEATURED_TRACK.date}
                </span>
              </div>

              <div className="group my-8 flex items-center gap-5">
                <TrackCover
                  src={FEATURED_TRACK.cover}
                  alt={`${FEATURED_TRACK.title} cover art`}
                  rankLabel="01"
                  className="w-24 h-24 sm:w-28 sm:h-28"
                  labelClassName="text-2xl"
                />
                <div className="min-w-0">
                  <span className="block font-mono text-2xl sm:text-3xl font-bold text-[#FF2A6D]/85 tabular-nums leading-none">
                    01
                  </span>
                  <h2 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7] break-words">
                    {FEATURED_TRACK.title}
                  </h2>
                </div>
              </div>

              <Waveform bars={24} className="max-w-full overflow-hidden" />
            </div>

            <div className="lg:col-span-7 border border-[#7E99B3]/25 bg-[#161E28]/55 p-8 sm:p-10 flex flex-col justify-between gap-8">
              <Reveal
                variant="left"
                className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#7E99B3]/20"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                    TOP STREAMED TRACK
                  </p>
                  <h3 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7]">
                    {FEATURED_TRACK.title}
                  </h3>
                </div>
                <span className="font-mono text-2xl font-bold text-[#05D9E8] tabular-nums">
                  {FEATURED_TRACK.duration}
                </span>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
                    PLAYS
                  </p>
                  <p className="mt-1.5 text-2xl font-bold text-[#EDF2F7] tabular-nums">
                    <CountUp value="6.49K" />
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
                    RELEASED
                  </p>
                  <p className="mt-1.5 text-2xl font-bold text-[#EDF2F7] tabular-nums">
                    {FEATURED_TRACK.date}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
                    DISCOGRAPHY
                  </p>
                  <p className="mt-1.5 text-lg font-bold text-[#EDF2F7]">
                    0 LP / 0 EP
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={FEATURED_TRACK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Stream Dividance on BandLab</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 4: Top Tracks Preview (Top 8) */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-8">
          <Reveal
            variant="left"
            className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#7E99B3]/20"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                MUSIC
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7]">
                Top Tracks
              </h2>
            </div>

            <a
              href="#/music"
              onClick={(e) => handleRouteClick(e, '/music')}
              className="inline-flex items-center gap-2 min-h-[44px] py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#05D9E8] hover:text-[#EDF2F7] transition-colors duration-150 whitespace-nowrap"
            >
              <span>Full Music Page</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOP_TRACKS.map((track, idx) => (
              <Reveal key={track.rank} delayMs={idx * 45}>
                <a
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#7E99B3]/20 hover:border-[#FF2A6D] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(255,42,109,0.14)] bg-[#161E28]/60 hover:bg-[#1C2634] p-6 flex flex-col justify-between min-h-[155px] h-full transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <TrackCover
                        src={track.cover}
                        alt={`${track.title} cover art`}
                        rankLabel={track.rank}
                        className="w-12 h-12"
                      />
                      <span className="font-mono text-xl font-bold text-[#7E99B3] group-hover:text-[#FF2A6D] tabular-nums transition-colors duration-150">
                        {track.rank}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#7E99B3]/60 group-hover:text-[#FF2A6D] shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-6 space-y-2">
                    <h3 className="text-lg font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150 break-words">
                      {track.title}
                    </h3>
                    <div className="flex items-center justify-between gap-3 font-mono text-xs text-[#7E99B3] tabular-nums">
                      <span>
                        <CountUp value={track.plays} /> plays
                      </span>
                      {track.duration && (
                        <span className="text-[#05D9E8]">{track.duration}</span>
                      )}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Section 5: About Teaser (Bio + Influences + Talents) */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                ABOUT TTU
              </span>
              <a
                href="#/about"
                onClick={(e) => handleRouteClick(e, '/about')}
                className="inline-flex items-center gap-2 min-h-[44px] py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#FF2A6D] hover:text-[#EDF2F7] transition-colors duration-150"
              >
                <span>Read About</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <blockquote className="text-lg sm:text-xl lg:text-2xl leading-[1.6] font-normal text-[#EDF2F7]">
              {ARTIST_BIO}
            </blockquote>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-[#7E99B3]/20 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3]">
              {TALENTS.map((talent, idx) => (
                <span key={talent} className="inline-flex items-center gap-4">
                  <span className="text-[#EDF2F7]">{talent}</span>
                  {idx < TALENTS.length - 1 && (
                    <span aria-hidden="true" className="text-[#7E99B3]/40">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#7E99B3]/25 bg-[#161E28]/65 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
                INFLUENCES
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#05D9E8]">
                Verona, VA, USA
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {INFLUENCES.map((artist) => (
                <span
                  key={artist}
                  className="border border-[#7E99B3]/20 bg-[#121820]/75 px-3.5 py-2 text-base font-medium text-[#EDF2F7]"
                >
                  {artist}
                </span>
              ))}
            </div>

            <a
              href="#/collections"
              onClick={(e) => handleRouteClick(e, '/collections')}
              className="group border border-[#7E99B3]/25 hover:border-[#FF2A6D] hover:-translate-y-0.5 bg-[#121820]/60 p-5 flex items-center justify-between gap-4 transition-all duration-150"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#05D9E8]">
                  COLLECTIONS
                </p>
                <p className="mt-1 text-lg font-bold text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150">
                  me (41) · jg (4)
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 text-[#7E99B3] group-hover:text-[#FF2A6D] shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </section>

      {/* Section 6: Platforms Strip + Connect CTA */}
      <section className="w-full">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-10">
          <Reveal
            variant="left"
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                PLATFORMS
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7]">
                Connect &amp; Collab
              </h2>
            </div>

            <a
              href="#/connect"
              onClick={(e) => handleRouteClick(e, '/connect')}
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base transition-colors duration-150 whitespace-nowrap"
            >
              <span>Send collabs!</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLATFORMS.map((item, idx) => (
              <Reveal key={item.platform} delayMs={idx * 45}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#7E99B3]/25 hover:border-[#05D9E8] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(5,217,232,0.12)] bg-[#161E28]/65 p-6 flex flex-col justify-between min-h-[150px] h-full transition-all duration-200"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                      {item.handle}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#7E99B3] group-hover:text-[#05D9E8] shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-6">
                    <h3 className="text-2xl font-bold text-[#EDF2F7] group-hover:text-[#05D9E8] transition-colors duration-150">
                      {item.platform}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-[#7E99B3] tabular-nums">
                      {item.details.join(' · ')}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
