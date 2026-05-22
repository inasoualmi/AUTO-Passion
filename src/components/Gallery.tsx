import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, X, ZoomIn } from 'lucide-react';
import { GALLERY_ARCHIVE } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section 
      id="gallery" 
      className="relative bg-[#050505] text-white px-6 md:px-12 py-24 md:py-36 overflow-hidden select-none cursor-none border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-white/10 pb-8 mb-16">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-red-600">[ 03 / SYSTEM GALLERY ]</span>
            <span className="h-[1.5px] w-8 bg-neutral-800" />
          </div>
          <h2 className="text-lg md:text-xl font-sans font-bold tracking-[0.3em] uppercase text-neutral-400">
            VISUAL ARCHIVE
          </h2>
        </div>

        {/* Curated Grid inspired by Fashion Editorials (Asymmetrical Grid blocks) */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          {GALLERY_ARCHIVE.map((item) => (
            <motion.div
              key={item.id}
              className={`relative ${item.aspect} overflow-hidden bg-black border border-white/10 group cursor-none flex flex-col justify-end`}
              variants={itemVariants}
            >
              {/* Image with subtle zoom on hover */}
              <img
                src={item.src}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover filtering grayscale contrast-125 saturate-50 group-hover:scale-105 group-hover:grayscale-0 group-hover:saturate-100 transition-all duration-1000 ease-out"
                referrerPolicy="no-referrer"
              />
              
              {/* Ambient Shadow Layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Interaction Overlay Marker */}
              <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                <ZoomIn className="w-3.5 h-3.5 text-red-500" />
              </div>

              {/* Technical Indicator Corner */}
              <div className="absolute top-4 left-4 z-10 font-mono text-[7px] text-neutral-500 tracking-widest uppercase">
                {item.id}_S.REF
              </div>

              {/* Bottom metadata panel */}
              <div className="relative z-10 p-5 md:p-6 mb-1 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500 ease-out text-left">
                <div className="text-[9px] font-mono tracking-widest text-red-500 uppercase font-semibold mb-1">
                  // {item.category}
                </div>
                <h3 className="text-sm md:text-base font-sans font-black tracking-widest text-white uppercase mb-4">
                  {item.title}
                </h3>

                {/* Technical camera settings strip */}
                <div className="border-t border-neutral-800/60 pt-3 flex items-center justify-between text-neutral-400 font-mono text-[8px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                  <div className="flex items-center gap-1">
                    <Camera className="w-3 h-3 text-neutral-600" />
                    <span>{item.shutterSpeed} · {item.aperture}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-neutral-600" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              {/* Action Click Overlay Mask - Triggers Fullscreen */}
              <button
                onClick={() => setSelectedItem(item)}
                className="absolute inset-0 w-full h-full bg-transparent border-0 opacity-0 cursor-none z-20 focus:outline-none"
                aria-label={`Open large projection of ${item.title}`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Fullbleed Projection Immersion Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Background click handler */}
            <div 
              className="absolute inset-0 cursor-none" 
              onClick={() => setSelectedItem(null)} 
            />

            {/* Modal Body Container */}
            <motion.div
              className="relative w-full max-w-5xl bg-neutral-950 border border-neutral-900 rounded-none overflow-hidden z-10 grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 backdrop-blur-md border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-none focus:outline-none"
                aria-label="Close projection viewer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Huge visual aspect (takes 7 cols) */}
              <div className="lg:col-span-8 bg-black flex items-center justify-center aspect-video lg:aspect-auto lg:h-[70vh]">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Column: Exhaustive Editorial Details (takes 4 cols) */}
              <div className="lg:col-span-4 p-6 md:p-8 flex flex-col justify-between text-left h-full border-t lg:border-t-0 lg:border-l border-neutral-900 bg-neutral-950/95 overflow-y-auto">
                <div className="space-y-6">
                  {/* Category */}
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-red-600 uppercase font-bold">
                      // {selectedItem.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-sans font-black tracking-widest text-white uppercase mt-1 leading-tight">
                      {selectedItem.title}
                    </h3>
                  </div>

                  {/* Telemetry data */}
                  <div className="border-t border-b border-neutral-900 py-4 space-y-3 font-mono text-[9px] text-neutral-400">
                    <div className="flex justify-between">
                      <span className="text-neutral-600">ARCHIVE ID</span>
                      <span className="text-white font-semibold">{selectedItem.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600">SHUTTER</span>
                      <span className="text-white font-semibold">{selectedItem.shutterSpeed || 'ST-N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600">APERTURE</span>
                      <span className="text-white font-semibold">{selectedItem.aperture || 'ST-N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600">FOCAL LENS</span>
                      <span className="text-white font-semibold">{selectedItem.focalLength || 'ST-N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600">STAGING PLACE</span>
                      <span className="text-white font-semibold">{selectedItem.location || 'ST-N/A'}</span>
                    </div>
                  </div>

                  <p className="text-[10px] sm:text-xs text-neutral-400 font-sans tracking-wide leading-relaxed font-light">
                    This photographic capture is part of Inas Oualmi’s permanent exploration of motorsport fluid dynamics. Prints and digital high-contrast raw layouts can be licensed upon request.
                  </p>
                </div>

                <div className="pt-6 border-t border-neutral-900 mt-6 lg:mt-0">
                  <button
                    onClick={() => {
                      alert("Inquiry logged for archive plate: " + selectedItem.title);
                      setSelectedItem(null);
                    }}
                    className="w-full py-3 border border-neutral-800 hover:border-white hover:bg-white hover:text-black text-white text-[10px] font-mono tracking-widest transition-all duration-300 rounded-none uppercase cursor-none"
                  >
                    REQUEST ARCHIVAL PRINT
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
