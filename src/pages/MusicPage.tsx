import {useMemo, useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  ARTIST_STATS,
  AppRoute,
  BANDLAB_TRACKS_URL,
  FEATURED_TRACK,
  JG_COLLECTION_TRACKS,
  ME_COLLECTION_TRACKS,
  TOP_TRACKS,
} from '../data/artistData';
import {CatalogTrack, FULL_CATALOG_TRACKS} from '../data/catalogData';
import {CountUp} from '../components/CountUp';
import {Reveal} from '../components/Reveal';
import {TrackCover} from '../components/TrackCover';
import {Waveform} from '../components/Waveform';

interface MusicPageProps {
  onNavigate: (route: AppRoute) => void;
}

type GenreFilter = 'All' | CatalogTrack['genre'];
const GENRE_FILTERS: readonly GenreFilter[] = [
  'All',
  'Trap',
  'Hip Hop',
  'Punk',
  'Rock',
  'Other',
];

export function MusicPage({onNavigate}: MusicPageProps) {
  const [genreFilter, setGenreFilter] = useState<GenreFilter>('All');

  const handleRouteClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  const filteredCatalog = useMemo(() => {
    if (genreFilter === 'All') {
      return FULL_CATALOG_TRACKS;
    }
    return FULL_CATALOG_TRACKS.filter((track) => track.genre === genreFilter);
  }, [genreFilter]);

  const releases2026 = useMemo(
    () => FULL_CATALOG_TRACKS.filter((track) => track.date.includes('2026')),
    [],
  );

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      {/* Section 1: Music Header + Core Stats */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            <div className="min-w-0">
              <p className="hero-slam font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                MUSIC
              </p>
              <h1
                style={{animationDelay: '70ms'}}
                className="hero-slam mt-3 text-[clamp(2.5rem,9vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-[#EDF2F7]"
              >
                Top Tracks
              </h1>
              <div
                style={{animationDelay: '130ms'}}
                className="hero-slam mt-4 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums"
              >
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

            <div
              style={{animationDelay: '160ms'}}
              className="hero-slam flex items-center gap-6 shrink-0"
            >
              <Waveform bars={20} className="hidden lg:flex h-9" />
              <a
                href={BANDLAB_TRACKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-pulse-accent inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[44px] px-7 py-3.5 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
              >
                <span>Listen on BandLab</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            style={{animationDelay: '210ms'}}
            className="hero-slam mt-10 grid grid-cols-1 md:grid-cols-3 border border-[#7E99B3]/20 bg-[#161E28]/60 divide-y md:divide-y-0 md:divide-x divide-[#7E99B3]/20"
          >
            <div className="px-6 py-6 sm:px-8 flex items-baseline justify-between gap-4">
              <CountUp
                value="266"
                className="text-3xl sm:text-4xl font-bold text-[#EDF2F7] tabular-nums"
              />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                tracks
              </span>
            </div>
            <div className="px-6 py-6 sm:px-8 flex items-baseline justify-between gap-4">
              <CountUp
                value="76.2K"
                className="text-3xl sm:text-4xl font-bold text-[#EDF2F7] tabular-nums"
              />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                total plays
              </span>
            </div>
            <div className="px-6 py-6 sm:px-8 flex items-baseline justify-between gap-4">
              <span className="text-2xl sm:text-3xl font-bold text-[#05D9E8]">
                0 LP / 0 EP
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                no albums
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: #1 Track Feature */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
          <a
            href={FULL_CATALOG_TRACKS[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-[#7E99B3]/25 hover:border-[#FF2A6D] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,42,109,0.16)] bg-gradient-to-r from-[#161E28] via-[#161E28] to-[#201624] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-200"
          >
            <div className="flex items-center gap-5 sm:gap-6">
              <TrackCover
                src={FULL_CATALOG_TRACKS[0].cover}
                alt={`${FEATURED_TRACK.title} cover art`}
                rankLabel="01"
                className="w-16 h-16 sm:w-20 sm:h-20"
                labelClassName="text-xl"
              />
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                  01 / TOP STREAMED · {FEATURED_TRACK.date}
                </span>
                <h2 className="mt-1.5 text-2xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150">
                  {FEATURED_TRACK.title}
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              <div className="font-mono text-sm sm:text-base text-[#7E99B3] tabular-nums">
                <CountUp value="6.49K" /> plays
              </div>
              <div className="font-mono text-lg font-bold text-[#05D9E8] tabular-nums">
                {FEATURED_TRACK.duration}
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-[#7E99B3] group-hover:text-[#FF2A6D] shrink-0"
                aria-hidden="true"
              />
            </div>
          </a>
        </Reveal>
      </section>

      {/* Section 3: Top 8 Tracks Table (kept as-is) */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-6">
          <Reveal
            variant="left"
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#EDF2F7]">
              Top 8 Tracks
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3]">
              BandLab
            </span>
          </Reveal>

          <div className="border border-[#7E99B3]/25 bg-[#161E28]/55">
            <div className="hidden md:grid md:grid-cols-[64px_1fr_180px_110px_80px] lg:grid-cols-[64px_1fr_200px_110px_80px] items-center px-6 lg:px-8 py-4 border-b border-[#7E99B3]/20 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7E99B3]">
              <span>RANK</span>
              <span>TRACK</span>
              <span>STREAMS</span>
              <span className="text-right">PLAYS</span>
              <span className="text-right">TIME</span>
            </div>

            <div className="divide-y divide-[#7E99B3]/15">
              {TOP_TRACKS.map((track, idx) => (
                <Reveal key={track.rank} delayMs={idx * 40}>
                  <a
                    href={track.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2.5 md:grid md:grid-cols-[64px_1fr_180px_110px_80px] lg:grid-cols-[64px_1fr_200px_110px_80px] md:items-center md:gap-0 min-h-[56px] px-4 py-4 sm:px-6 lg:px-8 sm:py-5 transition-all duration-150 hover:bg-[#1C2634] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,42,109,0.12)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#05D9E8]"
                  >
                    <div className="flex items-baseline justify-between gap-3 md:contents">
                      <div className="flex items-baseline gap-3 min-w-0 md:contents">
                        <span className="font-mono text-sm tracking-[0.12em] text-[#7E99B3] group-hover:text-[#FF2A6D] transition-colors duration-150 tabular-nums shrink-0">
                          {track.rank}
                        </span>

                        <span className="flex items-center gap-3 min-w-0 md:pr-6">
                          <TrackCover
                            src={track.cover}
                            alt={`${track.title} cover art`}
                            rankLabel={track.rank}
                            className="w-11 h-11"
                          />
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
                          <CountUp value={track.plays} />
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
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 4: Full Catalog (All 266 Tracks) */}
      <section
        id="full-catalog"
        className="w-full border-b border-[#7E99B3]/20 scroll-mt-16"
      >
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-8">
          <Reveal
            variant="left"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#7E99B3]/20"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
                FULL CATALOG
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7]">
                Full Catalog — {FULL_CATALOG_TRACKS.length} Tracks
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3] tabular-nums">
                Showing {filteredCatalog.length} of {FULL_CATALOG_TRACKS.length}{' '}
                tracks · 0 LP / 0 EP — no albums
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter catalog by genre"
              className="flex flex-wrap items-center gap-2"
            >
              {GENRE_FILTERS.map((genre) => {
                const isSelected = genreFilter === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => setGenreFilter(genre)}
                    className={`min-h-[44px] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] border transition-colors duration-150 whitespace-nowrap ${
                      isSelected
                        ? 'border-[#FF2A6D] bg-[#FF2A6D]/15 text-[#EDF2F7]'
                        : 'border-[#7E99B3]/25 bg-[#161E28]/60 text-[#7E99B3] hover:text-[#EDF2F7] hover:border-[#7E99B3]/60'
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="border border-[#7E99B3]/25 bg-[#161E28]/55">
            <div className="hidden md:grid md:grid-cols-[64px_1fr_110px_130px_90px_80px] items-center px-6 lg:px-8 py-4 border-b border-[#7E99B3]/20 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7E99B3]">
              <span>#</span>
              <span>TRACK</span>
              <span>GENRE</span>
              <span>DATE</span>
              <span className="text-right">PLAYS</span>
              <span className="text-right">TIME</span>
            </div>

            <div className="divide-y divide-[#7E99B3]/15">
              {filteredCatalog.map((track, idx) => (
                <Reveal key={track.number} delayMs={(idx % 10) * 30}>
                  <a
                    href={track.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 md:grid md:grid-cols-[64px_1fr_110px_130px_90px_80px] md:items-center md:gap-0 min-h-[56px] px-4 py-4 sm:px-6 lg:px-8 sm:py-4.5 transition-all duration-150 hover:bg-[#1C2634] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,42,109,0.12)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#05D9E8]"
                  >
                    <div className="flex items-baseline gap-3 min-w-0 md:contents">
                      <span className="font-mono text-sm tracking-[0.12em] text-[#7E99B3] group-hover:text-[#FF2A6D] transition-colors duration-150 tabular-nums shrink-0">
                        {String(track.number).padStart(2, '0')}
                      </span>

                      <span className="flex items-center gap-3 min-w-0 md:pr-6">
                        <TrackCover
                          src={track.cover}
                          alt={`${track.title} cover art`}
                          rankLabel={String(track.number).padStart(2, '0')}
                          className="w-11 h-11"
                        />
                        <span className="text-base sm:text-lg font-semibold tracking-tight text-[#EDF2F7] group-hover:text-[#FF2A6D] transition-colors duration-150 break-words">
                          {track.title}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 text-[#7E99B3]/70 md:text-[#7E99B3]/0 group-hover:text-[#FF2A6D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-8 md:pl-0 md:contents font-mono text-xs sm:text-sm">
                      <span className="text-[#FF2A6D] md:text-[#7E99B3] md:group-hover:text-[#EDF2F7] transition-colors duration-150">
                        {track.genre}
                      </span>

                      <span className="text-[#7E99B3] tabular-nums">
                        {track.date}
                      </span>

                      <span className="md:text-right text-[#EDF2F7]/90 tabular-nums">
                        <CountUp value={track.plays} />
                      </span>

                      <span className="md:text-right text-[#05D9E8] tabular-nums">
                        {track.duration}
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 border border-[#7E99B3]/20 bg-[#161E28]/50 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                  CATALOG STATUS
                </p>
                <p className="mt-2 text-lg sm:text-xl font-bold text-[#EDF2F7] tabular-nums">
                  {FULL_CATALOG_TRACKS.length} of 266 tracks listed · 0 LP / 0 EP
                  — no albums
                </p>
              </div>
            </div>

            <a
              href="#/collections"
              onClick={(e) => handleRouteClick(e, '/collections')}
              className="group lg:col-span-5 border border-[#7E99B3]/25 hover:border-[#05D9E8] hover:-translate-y-0.5 bg-[#161E28]/70 p-6 sm:p-8 flex items-center justify-between gap-4 transition-all duration-150"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#05D9E8]">
                  COLLECTIONS
                </p>
                <p className="mt-1.5 text-xl font-bold text-[#EDF2F7] group-hover:text-[#05D9E8] transition-colors duration-150 tabular-nums">
                  me ({ME_COLLECTION_TRACKS.length}) · jg (
                  {JG_COLLECTION_TRACKS.length})
                </p>
              </div>
              <ArrowRight
                className="w-5 h-5 text-[#7E99B3] group-hover:text-[#05D9E8] shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </section>

      {/* Section 5: Latest Releases (2026) */}
      <section className="w-full border-b border-[#7E99B3]/20">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-8">
          <Reveal
            variant="left"
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                LATEST
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7]">
                2026 Releases
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums">
              {releases2026.length} tracks in 2026
            </span>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {releases2026.map((track, idx) => (
              <Reveal key={track.number} delayMs={(idx % 6) * 40}>
                <a
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#7E99B3]/25 hover:border-[#05D9E8] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(5,217,232,0.12)] bg-[#161E28]/60 hover:bg-[#1C2634] p-6 flex flex-col justify-between min-h-[150px] h-full transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-3 font-mono text-xs">
                    <div className="flex items-center gap-3">
                      <TrackCover
                        src={track.cover}
                        alt={`${track.title} cover art`}
                        rankLabel={String(track.number).padStart(2, '0')}
                        className="w-12 h-12"
                      />
                      <span className="text-[#05D9E8] tabular-nums">
                        {track.date}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#7E99B3] group-hover:text-[#05D9E8] shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5 space-y-2">
                    <h3 className="text-lg font-bold tracking-tight text-[#EDF2F7] group-hover:text-[#05D9E8] transition-colors duration-150 break-words">
                      {track.title}
                    </h3>
                    <div className="flex items-center justify-between gap-3 font-mono text-xs text-[#7E99B3] tabular-nums">
                      <span>
                        {track.genre} · <CountUp value={track.plays} /> plays
                      </span>
                      <span className="text-[#EDF2F7]">{track.duration}</span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Section 6: Listen on BandLab CTA */}
      <section className="w-full">
        <Reveal className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="border border-[#7E99B3]/25 bg-[#161E28]/75 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                TTU — VERIFIED BANDLAB
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7]">
                Listen on BandLab
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] tabular-nums">
                1,430 followers · 76.2K total plays · 266 tracks · 0 LP / 0 EP — no
                albums
              </p>
            </div>

            <a
              href={BANDLAB_TRACKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-pulse-accent inline-flex items-center justify-center gap-2.5 w-full lg:w-auto min-h-[44px] px-8 py-4 bg-[#FF2A6D] hover:bg-[#ff407d] text-white font-semibold text-base tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Listen to Tracks</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
