import {AppRoute, NAV_ROUTES} from '../data/artistData';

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

  return (
    <footer className="w-full max-w-full bg-[#121820] border-t border-[#7E99B3]/20">
      <div className="responsive-container px-4 sm:px-8 lg:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
          TTU — VERIFIED PRO
        </p>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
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
                    ? 'text-[#FF2A6D]'
                    : 'text-[#7E99B3] hover:text-[#EDF2F7]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
