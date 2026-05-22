/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import CreativeDirection from './components/CreativeDirection';
import FeaturedProjects from './components/FeaturedProjects';
import Contact from './components/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    // Intersections observer to track current reading/viewing section
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Trigger when section occupies the sweet spot of viewport
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    const sections = ['hero', 'about', 'gallery', 'direction', 'projects', 'contact'];
    
    // Add brief timeout to allow DOM to properly populate after loading completes
    if (!loading) {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }

    return () => observer.disconnect();
  }, [loading]);

  return (
    <div className="bg-[#050505] text-white relative min-h-screen font-sans selection:bg-red-600 selection:text-white">
      {/* Exquisite custom cursor */}
      <CustomCursor />

      {/* Cinematic intro loading flow */}
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div className="relative animate-fade-in">
          {/* Header navigation bar */}
          <Navigation activeSection={activeSection} />

          {/* Core Layout Segments */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Gallery />
            <CreativeDirection />
            <FeaturedProjects />
            <Contact />
          </main>
        </div>
      )}
    </div>
  );
}
