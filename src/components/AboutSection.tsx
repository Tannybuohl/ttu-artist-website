import {ARTIST_BIO, INFLUENCES} from '../data/artistData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full border-b border-[#7E99B3]/20 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 py-16 lg:py-24">
        <div className="pb-8 border-b border-[#7E99B3]/20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
            ABOUT
          </p>
          <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight text-[#EDF2F7]">
            TTU
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 border border-[#7E99B3]/25 bg-[#161E28]/65 p-8 lg:p-10 flex flex-col justify-between gap-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#05D9E8]">
              BIO
            </span>

            <blockquote className="text-xl lg:text-[23px] leading-[1.6] font-normal text-[#EDF2F7]">
              {ARTIST_BIO}
            </blockquote>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7E99B3]">
                LOCATION
              </p>
              <p className="mt-3 text-2xl font-bold tracking-tight text-[#EDF2F7]">
                Verona, VA, USA
              </p>
            </div>

            <div className="border border-[#7E99B3]/25 bg-[#161E28]/65 p-8 flex-1 flex flex-col justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7E99B3]">
                INFLUENCES
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-4">
                {INFLUENCES.map((artist) => (
                  <li
                    key={artist}
                    className="border border-[#7E99B3]/20 bg-[#121820]/70 px-4 py-3.5 text-base font-medium text-[#EDF2F7]"
                  >
                    {artist}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
