import {ArrowUp, ArrowUpRight} from 'lucide-react';
import {AppRoute, NAV_ROUTES, PLATFORMS} from '../data/artistData';
import {prefersReducedMotion} from '../hooks/useInView';

interface FooterProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Footer({currentRoute, onNavigate}: FooterProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="w-full max-w-full bg-[#121820] border-t border-[#7E99B3]/20">
      <div className="responsive-container px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#7E99B3]/20">
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <a
                href="#/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-block text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#EDF2F7] hover:text-[#FF2A6D] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8]"
              >
                TTU
              </a>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
                Verona, VA, USA
              </p>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#05D9E8]">
              TTU — VERIFIED PRO
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2A6D]">
              PAGES
            </p>
            <nav
              aria-label="Footer Pages"
              className="flex flex-col items-start gap-1"
            >
              {NAV_ROUTES.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className={`inline-flex items-center min-h-[44px] py-2 font-mono text-xs uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8] ${
                      isActive
                        ? 'text-[#FF2A6D] font-bold'
                        : 'text-[#7E99B3] hover:text-[#EDF2F7]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#05D9E8]">
              PLATFORMS
            </p>
            <nav
              aria-label="Official Profiles"
              className="flex flex-col items-start gap-1"
            >
              {PLATFORMS.map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 min-h-[44px] py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7E99B3] hover:text-[#EDF2F7] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8]"
                >
                  <span>{item.platform}</span>
                  <span className="text-[#7E99B3]/60 group-hover:text-[#05D9E8] transition-colors duration-150">
                    ({item.handle})
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#7E99B3]/60 group-hover:text-[#FF2A6D] transition-colors duration-150 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3]">
            <span>© 2026 TTU</span>
            <span aria-hidden="true" className="text-[#7E99B3]/40">
              ·
            </span>
            <span>Verona, VA, USA</span>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 border border-[#7E99B3]/30 hover:border-[#FF2A6D] font-mono text-xs uppercase tracking-[0.18em] text-[#EDF2F7] hover:text-[#FF2A6D] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
