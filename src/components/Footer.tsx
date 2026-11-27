export function Footer() {
  const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="w-full bg-[#121820]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 py-8 flex items-center justify-between gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7E99B3]">
          TTU — VERIFIED PRO
        </p>

        <a
          href="#home"
          onClick={scrollToTop}
          className="font-mono text-xs uppercase tracking-[0.18em] text-[#7E99B3] hover:text-[#FF2A6D] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05D9E8]"
        >
          HOME
        </a>
      </div>
    </footer>
  );
}
