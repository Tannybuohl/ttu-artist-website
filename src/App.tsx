import {useCallback, useEffect, useState} from 'react';
import {AppRoute} from './data/artistData';
import {Navbar} from './components/Navbar';
import {MarqueeStrip} from './components/MarqueeStrip';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {MusicPage} from './pages/MusicPage';
import {CollectionsPage} from './pages/CollectionsPage';
import {AboutPage} from './pages/AboutPage';
import {ConnectPage} from './pages/ConnectPage';

function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '').trim();
  switch (cleaned) {
    case '/music':
      return '/music';
    case '/collections':
      return '/collections';
    case '/about':
      return '/about';
    case '/connect':
      return '/connect';
    case '':
    case '/':
    default:
      return '/';
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash),
  );

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }

    const handleHashChange = () => {
      setCurrentRoute(parseHashRoute(window.location.hash));
      window.scrollTo({top: 0, behavior: 'instant'});
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((route: AppRoute) => {
    const targetHash = `#${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
      window.scrollTo({top: 0, behavior: 'instant'});
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
    setCurrentRoute(route);
  }, []);

  return (
    <div className="min-h-screen bg-[#121820] text-[#EDF2F7] flex flex-col">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main key={currentRoute} className="flex-1 page-enter">
        {currentRoute === '/' && <HomePage onNavigate={navigate} />}
        {currentRoute === '/music' && <MusicPage onNavigate={navigate} />}
        {currentRoute === '/collections' && <CollectionsPage />}
        {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
        {currentRoute === '/connect' && <ConnectPage onNavigate={navigate} />}
      </main>
      <MarqueeStrip />
      <Footer currentRoute={currentRoute} onNavigate={navigate} />
    </div>
  );
}
