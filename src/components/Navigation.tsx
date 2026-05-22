import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
}

export default function Navigation({ activeSection }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: '01 / HERO', href: '#hero', id: 'hero' },
    { label: '02 / ARCHITECT', href: '#about', id: 'about' },
    { label: '03 / SYSTEM GALLERY', href: '#gallery', id: 'gallery' },
    { label: '04 / CREATIVE BIAS', href: '#direction', id: 'direction' },
    { label: '05 / SELECTIONS', href: '#projects', id: 'projects' },
    { label: '06 / CONDUIT', href: '#contact', id: 'contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-6 md:px-12 py-5 md:py-8 flex justify-between items-center ${
          scrolled ? 'bg-black/90 backdrop-blur-md border-b border-neutral-900/40 py-4 md:py-5' : 'bg-transparent'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Logo and Monogram */}
        <a 
          href="#hero" 
          onClick={(e) => handleScrollTo(e, '#hero')}
          className="flex items-center gap-3 group relative cursor-none"
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Minimal editorial box brand icon */}
            <span className="absolute inset-0 border border-neutral-700 group-hover:border-red-600 transition-colors duration-500" />
            <span className="text-xs font-mono font-bold tracking-widest text-white group-hover:text-red-500 transition-colors duration-500">I</span>
            {/* Corner dynamic highlights to represent racing lines */}
            <span className="absolute top-0 right-0 w-1.5 h-[1px] bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute bottom-0 left-0 w-1.5 h-[1px] bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-sans font-bold tracking-[0.35em] text-white leading-none">
              INAS OUALMI
            </span>
            <span className="text-[7.5px] font-mono tracking-[0.25em] text-neutral-500 mt-1 uppercase leading-none hidden sm:block">
              MOTORSPORT ARCHITECT
            </span>
          </div>
        </a>

        {/* Desktop menu */}
        <div className="hidden lg:flex items-center gap-8 font-mono text-[10.5px]">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="relative text-neutral-400 hover:text-white transition-colors py-2 tracking-widest cursor-none flex items-center gap-1.5"
              >
                {isActive && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="w-1 h-1 bg-red-600 rounded-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="border border-neutral-800 hover:border-white text-white text-[9px] font-mono tracking-[0.2em] px-5 py-2.5 rounded-none flex items-center gap-1.5 bg-neutral-950 hover:bg-white hover:text-black transition-all duration-300 uppercase cursor-none"
          >
            <span>COMMISSION</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Mobile Hamburger menu */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-neutral-400 hover:text-white p-2 focus:outline-none cursor-none relative z-50"
          aria-label="Toggle navigation drawer"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </motion.nav>

      {/* Fullscreen Mobile Drawer overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black z-30 flex flex-col justify-between p-8 pt-28"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="space-y-8 flex flex-col items-start pt-4">
              {menuItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className="text-2xl md:text-4xl font-sans tracking-widest font-extrabold text-neutral-400 hover:text-white transition-colors relative flex items-center gap-4 cursor-none uppercase"
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                  >
                    <span className="text-sm font-mono text-neutral-600">0{index + 1}</span>
                    <span className={isActive ? 'text-white font-black' : ''}>
                      {item.label.split(' / ')[1]}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 bg-red-600 rounded-full" />
                    )}
                  </motion.a>
                );
              })}
            </div>

            <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row md:justify-between font-mono text-[10px] tracking-widest text-neutral-500 space-y-4 md:space-y-0 uppercase">
              <div>INAS OUALMI PORTFOLIO v2026</div>
              <div className="flex gap-4">
                <a href="#instagram" className="hover:text-white cursor-none">INSTAGRAM</a>
                <span>/</span>
                <a href="#behance" className="hover:text-white cursor-none">BEHANCE</a>
                <span>/</span>
                <a href="#linkedin" className="hover:text-white cursor-none">LINKEDIN</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
