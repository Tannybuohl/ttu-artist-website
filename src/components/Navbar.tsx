import {ArrowUpRight} from 'lucide-react';
import {
  AppRoute,
  BANDLAB_TRACKS_URL,
  NAV_ROUTES,
} from '../data/artistData';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Navbar({currentRoute, onNavigate}: NavbarProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#121820]/92 backdrop-blur-md border-b border-[#7E99B3]/20">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-baseline gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8]"
        >
          <span className="text-lg font-bold tracking-tight text-[#EDF2F7]">
            TTU
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E99B3]">
            — verified <span className="text-[#05D9E8]">BANDLAB</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="flex items-center gap-6 lg:gap-9"
        >
          {NAV_ROUTES.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 font-mono text-xs uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8] ${
                  isActive
                    ? 'text-[#EDF2F7] font-bold'
                    : 'text-[#7E99B3] hover:text-[#EDF2F7]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[2px] h-[2px] transition-opacity duration-150 ${
                    isActive
                      ? 'bg-[#FF2A6D] opacity-100'
                      : 'bg-[#FF2A6D] opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <a
          href={BANDLAB_TRACKS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#EDF2F7] border border-[#7E99B3]/35 hover:border-[#FF2A6D] hover:text-[#FF2A6D] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
        >
          <span>BandLab</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
