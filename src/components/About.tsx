import { motion } from 'motion/react';
import { INAS_PORTRAIT, EDITORIAL_COPY } from '../data';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  return (
    <section 
      id="about" 
      className="relative bg-[#050505] text-white px-6 md:px-12 py-24 md:py-36 overflow-hidden select-none cursor-none border-t border-white/10"
    >
      {/* Editorial Watermark Logo */}
      <div className="absolute right-0 top-1/4 translate-x-12 pointer-events-none hidden lg:block opacity-[0.015]">
        <div className="text-[14vw] font-black tracking-widest font-sans uppercase">
          VELOCITY
        </div>
      </div>

      <motion.div 
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-20%' }}
      >
        {/* Section Header */}
        <motion.div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-white/10 pb-8 mb-16" variants={itemVariants}>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-red-600">[ 02 / ARCHITECT ]</span>
            <span className="h-[1.5px] w-8 bg-neutral-800" />
          </div>
          <h2 className="text-lg md:text-xl font-sans font-bold tracking-[0.3em] uppercase text-neutral-400">
            CREATOR CONTEXT
          </h2>
        </motion.div>

        {/* Asymmetrical Layout Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Column: Portrait and Specs Frame (takes 5 cols) */}
          <motion.div className="lg:col-span-5 space-y-6" variants={itemVariants}>
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-950 border border-white/10 group">
              {/* Subtle tech border overlay */}
              <div className="absolute top-2 left-2 z-10 font-mono text-[7px] text-neutral-500 tracking-wider">
                FRAME_REFERENCE_02//IP
              </div>
              <div className="absolute bottom-2 right-2 z-10 font-mono text-[7px] text-red-600 tracking-wider">
                ISO 400 | PORTRAIT
              </div>
              
              <motion.img
                src={INAS_PORTRAIT}
                alt="Inas Oualmi Portrait"
                className="w-full h-full object-cover filtering grayscale contrast-110 saturate-50 transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-neutral-950/20 mix-blend-color-burn" />
              {/* Visual red framing corners */}
              <span className="absolute top-0 left-0 w-2.5 h-[1.5px] bg-red-600" />
              <span className="absolute top-0 left-0 w-[1.5px] h-2.5 bg-red-600" />
              <span className="absolute bottom-0 right-0 w-2.5 h-[1.5px] bg-red-600" />
              <span className="absolute bottom-0 right-0 w-[1.5px] h-2.5 bg-red-600" />
            </div>
            
            {/* Technical Detail Sheet below Portrait */}
            <div className="border border-white/10 p-5 bg-neutral-950/50 font-mono text-[9px] text-neutral-400 space-y-2 mt-4">
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>IDENTITY / ORIGIN</span>
                <span className="text-white">INAS OUALMI</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>FOCUS CLASSIFICATION</span>
                <span className="text-white">MOTORSPORT BRAND ARCHITECTURE</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>FAVOURITE STAGING SPEC</span>
                <span className="text-white">PORSCHE 911 (AIR-COOLED HERITAGE)</span>
              </div>
              <div className="flex justify-between">
                <span>PRIMARY WORK STAGE</span>
                <span className="text-white">PARIS / STUTTGART / GLOBAL</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Copy & Values Card Matrix (takes 7 cols) */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Biography Copy Block */}
            <div className="space-y-6">
              <motion.h3 
                className="text-2xl md:text-4xl lg:text-5xl font-sans tracking-tight leading-[1.1] font-black text-white uppercase text-left" 
                variants={itemVariants}
              >
                {EDITORIAL_COPY.about.title}
              </motion.h3>
              
              <motion.p 
                className="text-base md:text-lg text-neutral-300 font-sans tracking-wide leading-relaxed font-normal text-left"
                variants={itemVariants}
              >
                {EDITORIAL_COPY.about.intro}
              </motion.p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-left">
                <motion.p 
                  className="text-xs text-neutral-400 font-sans tracking-wide leading-relaxed font-light"
                  variants={itemVariants}
                >
                  {EDITORIAL_COPY.about.bio1}
                </motion.p>
                <motion.p 
                  className="text-xs text-neutral-400 font-sans tracking-wide leading-relaxed font-light"
                  variants={itemVariants}
                >
                  {EDITORIAL_COPY.about.bio2}
                </motion.p>
              </div>
            </div>

            {/* Core Architectural Pillars Cards Layout */}
            <div className="space-y-4 pt-4 text-left">
              <motion.h4 className="text-[10px] font-mono tracking-[0.25em] text-neutral-500 uppercase pb-2 border-b border-white/10" variants={itemVariants}>
                CORE METRICS & ETHOS
              </motion.h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {EDITORIAL_COPY.about.values.map((v) => (
                  <motion.div
                    key={v.num}
                    className="border border-white/10 p-5 bg-neutral-950 hover:bg-neutral-900/40 hover:border-white/20 transition-all duration-300 relative group flex flex-col justify-between"
                    variants={itemVariants}
                  >
                    {/* Top small counter */}
                    <div className="flex justify-between items-baseline mb-6 font-mono">
                      <span className="text-red-600 text-xs font-bold">{v.num}</span>
                      <span className="text-[7.5px] text-neutral-600 group-hover:text-neutral-400 transition-colors">ST_PILAR</span>
                    </div>

                    {/* Value Body */}
                    <div className="space-y-2">
                      <h5 className="text-xs font-sans tracking-widest font-black text-white uppercase">
                        {v.title}
                      </h5>
                      <p className="text-[10px] text-neutral-400 font-sans tracking-wide font-light leading-normal">
                        {v.desc}
                      </p>
                    </div>

                    {/* Carmine red bottom-line animation on hover */}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-600 group-hover:w-full transition-all duration-500 ease-out" />
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}
