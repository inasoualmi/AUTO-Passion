import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE, EDITORIAL_COPY } from '../data';

export default function Hero() {
  const handleScrollDown = () => {
    const target = document.querySelector('#about');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen bg-[#050505] flex flex-col justify-between overflow-hidden p-6 md:p-12 pt-32 md:pt-40 select-none cursor-none"
    >
      {/* Decorative vertical rails inspired by design specs */}
      <div className="absolute left-6 bottom-32 -rotate-90 origin-left text-[9px] uppercase tracking-[1em] text-white/10 whitespace-nowrap hidden lg:block font-mono select-none pointer-events-none">
        Precision. Sophistication. Motion.
      </div>

      {/* Background Cinematic Image with Ken Burns / zoom-in animation */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="w-full h-full relative"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.55 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={HERO_IMAGE}
            alt="Porsche Cinematic Motorsport Racetrack Blur"
            className="w-full h-full object-cover filtering brightness-75 contrast-125"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        {/* Soft elegant gradient overlays for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-1" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/85 z-1" />
      </div>

      {/* Top right floating telemetry specs to ground the aesthetic */}
      <div className="absolute top-28 right-6 md:right-12 z-10 text-right hidden md:block">
        <motion.div
          className="font-mono text-[8px] md:text-[9.5px] text-neutral-500 uppercase tracking-[0.2em] space-y-1.5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 0.6, x: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div>LAT: 48.7758° N (STUTTGART)</div>
          <div>SPEED MATRIX: STAGES_01_06</div>
          <div>EST. SHUTTER: AUTO / 0.04s</div>
          <div className="flex justify-end items-center gap-1">
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
            <span>METRIC COMPILER AR_911</span>
          </div>
        </motion.div>
      </div>

      {/* Hero Central Typography (Choreographed entrance) */}
      <div className="relative z-10 max-w-5xl self-start mt-6 md:mt-12">
        <div className="overflow-hidden">
          <motion.p
            className="text-[10px] md:text-xs font-mono tracking-[0.4em] text-red-600 uppercase font-semibold mb-4 flex items-center gap-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="h-[1px] w-6 bg-red-600" />
            <span>VOLUMETRIC MONOGRAPH</span>
          </motion.p>
        </div>

        <div className="overflow-hidden space-y-2 md:space-y-4">
          <motion.h2
            className="text-4xl sm:text-6xl md:text-8xl font-sans font-black tracking-tighter text-white uppercase leading-[0.9] text-left"
            initial={{ y: 150 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {EDITORIAL_COPY.hero.title.split('. ')[0]}.
          </motion.h2>
          <motion.h2
            className="text-4xl sm:text-6xl md:text-8xl font-sans font-black tracking-tighter text-transparent uppercase leading-[0.9] text-left"
            style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.4)' }}
            initial={{ y: 150 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {EDITORIAL_COPY.hero.title.split('. ')[1]}.
          </motion.h2>
          <motion.h2
            className="text-4xl sm:text-6xl md:text-8xl font-sans font-black tracking-tighter text-white uppercase leading-[0.9] text-left"
            initial={{ y: 150 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {EDITORIAL_COPY.hero.title.split('. ')[2]}
          </motion.h2>
        </div>

        <div className="overflow-hidden mt-6 md:mt-8 max-w-md">
          <motion.p
            className="text-xs md:text-sm text-neutral-400 font-sans tracking-wide leading-relaxed font-light text-left"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {EDITORIAL_COPY.hero.description}
          </motion.p>
        </div>
      </div>

      {/* Hero Grid Footer Details */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-neutral-900 mt-12 w-full text-left">
        <div className="space-y-1">
          <motion.div
            className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            CREATOR SPEC
          </motion.div>
          <motion.div
            className="text-xs text-white uppercase tracking-wider font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            INAS OUALMI PORTFOLIO
          </motion.div>
        </div>

        <div className="space-y-1">
          <motion.div
            className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            AESTHETIC BASIS
          </motion.div>
          <motion.div
            className="text-xs text-neutral-300 uppercase tracking-widest font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            PORSCHE VISUAL LANGUAGE / MINIMALISM
          </motion.div>
        </div>

        {/* Action scroll down button */}
        <div className="flex items-end md:justify-end">
          <motion.button
            onClick={handleScrollDown}
            className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] font-medium text-white hover:text-red-500 transition-colors uppercase py-2 cursor-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <span>{EDITORIAL_COPY.hero.scrollText}</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4.5 h-4.5 text-red-600" />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
