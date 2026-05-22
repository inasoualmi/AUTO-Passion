import { motion } from 'motion/react';
import { Sparkles, Compass, Eye, Quote } from 'lucide-react';
import { CAMPAIGN_MOODBOARD } from '../data';

export default function CreativeDirection() {
  const typographySamples = [
    {
      family: 'Space Grotesk',
      classification: 'Display Sans-Serif',
      usage: 'Bold headlines, technical structures, metric labels',
      preview: '911 SPEED APEX',
      weight: 'font-sans font-black tracking-tight uppercase',
    },
    {
      family: 'Playfair Display',
      classification: 'Luxury Serif Accent',
      usage: 'Editorial quotes, storytelling statements, chapter marks',
      preview: 'Design is absolute restraint.',
      weight: 'font-serif italic font-light tracking-wide',
    },
    {
      family: 'JetBrains Mono',
      classification: 'Tactical Timing Font',
      usage: 'Logistics data, telemetry metrics, technical indexes',
      preview: 'SYS-ID: [04_CRBT] TEMP: 85°C',
      weight: 'font-mono text-xs tracking-[0.1em] text-red-600',
    },
  ];

  const brandPillars = [
    {
      title: 'STUTTGART DRAFTING',
      desc: 'Form follows velocity. Adapting mathematical teardrop shapes of high-speed performance coupes into dynamic grid architectures.',
      icon: Compass,
    },
    {
      title: 'COUTURE SILHOUETTE',
      desc: 'Introducing tailored wool, structured lapels, and raw silver zips into modern carbon-clad racing paddocks.',
      icon: Sparkles,
    },
    {
      title: 'MONOCHROME DISCIPLINE',
      desc: 'Relying heavily on visual absence, letting raw contrast, deep charcoal values, and shadows carry complete narrative weight.',
      icon: Eye,
    },
  ];

  return (
    <section 
      id="direction" 
      className="relative bg-[#050505] text-white px-6 md:px-12 py-24 md:py-36 overflow-hidden select-none cursor-none border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-white/10 pb-8 mb-16">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-red-600">[ 04 / CREATIVE BIAS ]</span>
            <span className="h-[1.5px] w-8 bg-neutral-800" />
          </div>
          <h2 className="text-lg md:text-xl font-sans font-bold tracking-[0.3em] uppercase text-neutral-400">
            CREATIVE DIRECTION
          </h2>
        </div>

        {/* Content Matrix (Grid 1: Moodboards & Storytelling) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          
          {/* Left Block: Moodboard row loop with quotes */}
          <div className="space-y-12">
            <h3 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-white uppercase text-left">
              CAMPAIGN CODES & VISUAL THEORY
            </h3>

            <div className="space-y-8">
              {CAMPAIGN_MOODBOARD.map((board, i) => (
                <motion.div 
                   key={board.id}
                  className="border border-white/10 p-6 bg-neutral-950 flex flex-col md:flex-row gap-6 items-center text-left hover:border-white/20 transition-colors duration-300"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  {/* Photo crop */}
                  <div className="relative w-full md:w-44 aspect-square md:aspect-[3/4] overflow-hidden bg-black shrink-0 border border-white/10">
                    <img
                      src={board.src}
                      alt={board.title}
                      className="w-full h-full object-cover filtering grayscale contrast-125 saturate-50 hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Copy detail */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-mono bg-neutral-900 text-neutral-400 px-2.5 py-1 tracking-widest uppercase">
                        {board.category}
                      </span>
                    </div>

                    <h4 className="text-sm font-sans font-black tracking-widest text-white uppercase">
                      {board.title}
                    </h4>

                    {board.quote && (
                      <div className="relative pl-6 text-neutral-300 italic text-[11px] font-serif leading-relaxed">
                        <Quote className="w-3.5 h-3.5 text-red-600 absolute left-0 top-0 opacity-40" />
                        "{board.quote}"
                      </div>
                    )}

                    {/* Tag bubbles */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {board.tags.map((tag) => (
                        <span key={tag} className="text-[8px] font-mono text-neutral-500 tracking-wider">
                          #{tag.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Block: Typography Spec Sheet & Aesthetic Pillars */}
          <div className="space-y-12">
            <h3 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-white uppercase text-left">
              TYPOGRAPHIC SYSTEM & DISCIPLINE
            </h3>

             {/* Typography sample cards */}
            <div className="space-y-4 text-left">
              {typographySamples.map((samp, i) => (
                <motion.div 
                  key={samp.family}
                  className="border border-white/10 bg-neutral-950 p-6 relative overflow-hidden group hover:border-white/20 transition-colors duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-[9px] font-mono text-neutral-500 tracking-widest uppercase">
                      {samp.family} ({samp.classification})
                    </span>
                    <span className="text-[8px] font-mono text-red-600">SYS_FONT_v0{i+1}</span>
                  </div>

                  {/* Large sample visual preview */}
                  <div className={`text-xl sm:text-2xl font-bold border-b border-white/10 pb-3 mb-3 text-white ${samp.weight}`}>
                    {samp.preview}
                  </div>

                  <p className="text-[10px] text-neutral-400 font-sans tracking-wide leading-relaxed font-light">
                    {samp.usage}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

        {/* Section Bottom row: Key Narrative Pillars */}
        <div className="mt-16 sm:mt-24 pt-16 border-t border-neutral-900 text-left">
          <h3 className="text-[11px] font-mono tracking-[0.3em] text-neutral-500 uppercase mb-8">
            CREATIVE CAMPAIGN ARCHETYPES
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brandPillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div 
                  key={p.title}
                  className="space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-none border border-neutral-800 flex items-center justify-center text-red-600 bg-neutral-950 group-hover:border-red-600 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-sans tracking-widest font-black text-white uppercase">
                      {p.title}
                    </h4>
                  </div>
                  <p className="text-[10px] sm:text-xs text-neutral-400 font-sans tracking-wide leading-relaxed font-light">
                    {p.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
