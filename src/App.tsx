import {useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {MusicSection} from './components/MusicSection';
import {AboutSection} from './components/AboutSection';
import {ConnectSection} from './components/ConnectSection';
import {Footer} from './components/Footer';

const SECTION_IDS = ['home', 'music', 'about', 'connect'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#121820] text-[#EDF2F7] flex flex-col">
      <Navbar activeSection={activeSection} />
      <main className="flex-1">
        <Hero />
        <MusicSection />
        <AboutSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}
