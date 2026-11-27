import {ArrowUpRight} from 'lucide-react';
import {SOCIAL_LINKS} from '../data/artistData';

export function ConnectSection() {
  return (
    <section
      id="connect"
      className="w-full border-b border-[#7E99B3]/20 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-[#7E99B3]/20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
              CONNECT
            </p>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight text-[#EDF2F7]">
              Connect &amp; Collab
            </h2>
          </div>

          <p className="text-lg font-medium text-[#05D9E8]">Send collabs!</p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOCIAL_LINKS.map((item) => {
            const hoverBorder =
              item.accent === 'pink'
                ? 'hover:border-[#FF2A6D]'
                : item.accent === 'cyan'
                  ? 'hover:border-[#05D9E8]'
                  : 'hover:border-[#EDF2F7]/60';

            const hoverText =
              item.accent === 'pink'
                ? 'group-hover:text-[#FF2A6D]'
                : item.accent === 'cyan'
                  ? 'group-hover:text-[#05D9E8]'
                  : 'group-hover:text-[#EDF2F7]';

            return (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group border border-[#7E99B3]/25 bg-[#161E28]/70 hover:bg-[#1A2431] ${hoverBorder} p-8 flex flex-col justify-between min-h-[190px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
                    {item.platform}
                  </span>
                  <ArrowUpRight
                    className={`w-5 h-5 text-[#7E99B3] ${hoverText} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150`}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8">
                  <h3
                    className={`text-2xl font-bold tracking-tight text-[#EDF2F7] ${hoverText} transition-colors duration-150`}
                  >
                    {item.platform}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#7E99B3] tabular-nums">
                    {item.details.map((detail, index) => (
                      <span key={detail} className="inline-flex items-center gap-2.5">
                        <span>{detail}</span>
                        {index < item.details.length - 1 && (
                          <span aria-hidden="true" className="text-[#7E99B3]/40">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
