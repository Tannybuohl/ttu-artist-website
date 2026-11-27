import {ArrowUpRight} from 'lucide-react';
import {SOCIAL_LINKS} from '../data/artistData';
import {Waveform} from '../components/Waveform';

export function ConnectPage() {
  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <section className="w-full border-b border-[#7E99B3]/20">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
                CONNECT
              </p>
              <h1 className="mt-3 text-[clamp(2.25rem,8.5vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-[#EDF2F7]">
                Connect &amp; Collab
              </h1>
              <p className="mt-4 text-xl sm:text-2xl font-medium text-[#05D9E8]">
                Send collabs!
              </p>
            </div>

            <Waveform bars={22} className="h-9 sm:h-10 max-w-full overflow-hidden" />
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="responsive-container px-4 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {SOCIAL_LINKS.map((item, idx) => {
              const hoverBorder =
                item.accent === 'pink'
                  ? 'hover:border-[#FF2A6D]'
                  : item.accent === 'cyan'
                    ? 'hover:border-[#05D9E8]'
                    : 'hover:border-[#EDF2F7]/65';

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
                  className={`group border border-[#7E99B3]/25 bg-[#161E28]/70 hover:bg-[#1A2431] ${hoverBorder} p-6 sm:p-10 flex flex-col justify-between min-h-[200px] sm:min-h-[260px] lg:min-h-[300px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3] tabular-nums">
                      0{idx + 1} / {item.platform}
                    </span>
                    <ArrowUpRight
                      className={`w-6 h-6 text-[#7E99B3] ${hoverText} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-4 mt-8">
                    <h2
                      className={`text-3xl sm:text-4xl font-bold tracking-tight text-[#EDF2F7] ${hoverText} transition-colors duration-150`}
                    >
                      {item.platform}
                    </h2>

                    <div className="pt-4 border-t border-[#7E99B3]/20 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#7E99B3] tabular-nums">
                      {item.details.map((detail, index) => (
                        <span
                          key={detail}
                          className="inline-flex items-center gap-3"
                        >
                          <span className="text-[#EDF2F7]/90">{detail}</span>
                          {index < item.details.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-[#7E99B3]/40"
                            >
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
    </div>
  );
}
