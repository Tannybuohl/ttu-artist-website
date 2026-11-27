import {BANDLAB_TRACKS_URL} from '../data/artistData';

interface NavbarProps {
  activeSection: string;
}

const NAV_ITEMS = [
  {id: 'home', label: 'HOME'},
  {id: 'music', label: 'MUSIC'},
  {id: 'about', label: 'ABOUT'},
  {id: 'connect', label: 'CONNECT'},
] as const;

export function Navbar({activeSection}: NavbarProps) {
  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#121820]/90 backdrop-blur-md border-b border-[#7E99B3]/20">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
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
          className="flex items-center gap-7 lg:gap-10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1 font-mono text-xs uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8] ${
                  isActive
                    ? 'text-[#EDF2F7]'
                    : 'text-[#7E99B3] hover:text-[#EDF2F7]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[2px] h-[2px] transition-opacity duration-150 ${
                    isActive ? 'bg-[#FF2A6D] opacity-100' : 'bg-[#FF2A6D] opacity-0'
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
          className="px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#EDF2F7] border border-[#7E99B3]/35 hover:border-[#FF2A6D] hover:text-[#FF2A6D] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05D9E8]"
        >
          Listen to Tracks
        </a>
      </div>
    </header>
  );
}
