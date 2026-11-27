import {useEffect, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 w-full max-w-full bg-[#121820]/95 backdrop-blur-md border-b border-[#7E99B3]/20">
      <div className="responsive-container px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-3 md:gap-8">
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-baseline gap-2 min-h-[44px] py-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8]"
        >
          <span className="text-lg font-bold tracking-tight text-[#EDF2F7]">
            TTU
          </span>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E99B3]">
            — verified <span className="text-[#05D9E8]">BANDLAB</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-9"
        >
          {NAV_ROUTES.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 font-mono text-xs uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8] ${
                  isActive
                    ? 'text-[#EDF2F7] font-bold'
                    : 'text-[#7E99B3] hover:text-[#EDF2F7]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity duration-150 ${
                    isActive
                      ? 'bg-[#FF2A6D] opacity-100'
                      : 'bg-[#FF2A6D] opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={BANDLAB_TRACKS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#EDF2F7] border border-[#7E99B3]/35 hover:border-[#FF2A6D] hover:text-[#FF2A6D] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
          >
            <span>BANDLAB</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] border border-[#7E99B3]/35 bg-[#161E28] text-[#EDF2F7] hover:border-[#FF2A6D] hover:text-[#FF2A6D] transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile Navigation"
          className="md:hidden w-full border-t border-[#7E99B3]/20 bg-[#121820] px-4 py-3 flex flex-col divide-y divide-[#7E99B3]/15"
        >
          {NAV_ROUTES.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between min-h-[48px] px-3 py-3 font-mono text-base uppercase tracking-[0.16em] transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#05D9E8] ${
                  isActive
                    ? 'text-[#FF2A6D] font-bold bg-[#161E28]'
                    : 'text-[#EDF2F7] hover:text-[#05D9E8] hover:bg-[#161E28]/60'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-[2px] bg-[#FF2A6D]"
                  />
                )}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
