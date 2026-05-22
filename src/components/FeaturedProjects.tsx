import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown, ChevronUp, Layers, Calendar, Bookmark, Eye } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data';
import { ProjectItem } from '../types';

export default function FeaturedProjects() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedProjectId === id) {
      setExpandedProjectId(null);
    } else {
      setExpandedProjectId(id);
    }
  };

  return (
    <section 
      id="projects" 
      className="relative bg-[#050505] text-white px-6 md:px-12 py-24 md:py-36 overflow-hidden select-none cursor-none border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-white/10 pb-8 mb-16">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-red-600">[ 05 / SELECTIONS ]</span>
            <span className="h-[1.5px] w-8 bg-neutral-800" />
          </div>
          <h2 className="text-lg md:text-xl font-sans font-bold tracking-[0.3em] uppercase text-neutral-400">
            FEATURED COMMISSIONED WORK
          </h2>
        </div>

        {/* Prototyping Projects: Grid of Columns (Monochrome Premium layout) */}
        <div className="space-y-8">
          {FEATURED_PROJECTS.map((project, index) => {
            const isExpanded = expandedProjectId === project.id;
            return (
              <motion.div
                key={project.id}
                className="border border-white/10 bg-neutral-950 overflow-hidden hover:border-white/20 transition-all duration-500 text-left"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-10%' }}
              >
                {/* Major Row Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 md:p-8">
                  
                  {/* Aspect Thumbnail Container (takes 4 cols) */}
                  <div className="lg:col-span-4 relative aspect-video lg:aspect-[4/3] overflow-hidden bg-black border border-white/10 group">
                    <img
                      src={project.src}
                      alt={project.title}
                      className="w-full h-full object-cover filtering grayscale contrast-115 transition-transform duration-1000 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-neutral-950/20 mix-blend-color-burn" />
                    {/* Index display overlay */}
                    <div className="absolute top-3 left-3 z-10 font-mono text-[8px] tracking-widest text-neutral-400 bg-black/75 px-2 py-1 border border-neutral-850">
                      CASE_0{index + 1}
                    </div>
                  </div>

                  {/* Context Info (takes 6 cols) */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-4 font-mono text-[9px] text-neutral-500 tracking-wider">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-red-600" />
                        <span>YEAR: {project.year}</span>
                      </div>
                      <span className="hidden sm:inline text-neutral-800">|</span>
                      <div className="flex items-center gap-1">
                        <Layers className="w-3 h-3 text-neutral-600" />
                        <span>{project.category}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xl md:text-2xl font-sans font-black tracking-tight text-white uppercase">
                        {project.title}
                      </h3>
                      <p className="text-xs md:text-sm font-sans tracking-widest text-neutral-400 uppercase font-light">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-neutral-400 font-sans tracking-wide leading-relaxed font-light line-clamp-2 lg:line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Expand / Actions (takes 2 cols) */}
                  <div className="lg:col-span-2 flex lg:flex-col items-stretch justify-between lg:justify-center gap-3 border-t lg:border-t-0 border-neutral-900 pt-4 lg:pt-0">
                    <button
                      onClick={() => toggleExpand(project.id)}
                      className="flex-1 lg:flex-none py-3 px-4 border border-neutral-800 hover:border-white text-white font-mono text-[9px] tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 rounded-none cursor-none bg-neutral-900 hover:bg-black"
                    >
                      <span>{isExpanded ? 'CLOSE BRIEF' : 'VIEW DETAIL'}</span>
                      {isExpanded ? <ChevronUp className="w-3 h-3 text-red-500" /> : <ChevronDown className="w-3 h-3 text-red-500" />}
                    </button>
                  </div>

                </div>

                {/* Expanded Details Section */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      className="border-t border-neutral-900 bg-neutral-950 p-6 md:p-8 space-y-6"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                        {/* Brief columns Description (6 cols) */}
                        <div className="md:col-span-6 space-y-4">
                          <h4 className="text-[10px] font-mono tracking-widest text-red-600 uppercase flex items-center gap-2">
                            <Bookmark className="w-3.5 h-3.5" />
                            <span>STRATEGIC INTENTION & METRICS</span>
                          </h4>
                          <p className="text-xs text-neutral-300 font-sans tracking-wide leading-relaxed font-light">
                            {project.description}
                          </p>
                          <p className="text-xs text-neutral-400 font-sans tracking-wide leading-relaxed font-light">
                            The campaign was optimized to target top-tier high-net-worth collectors and automotive enthusiasts who appreciate raw historical heritage combined with uncompromising minimalist graphic aesthetics.
                          </p>
                        </div>

                        {/* Deliverables checklist (6 cols) */}
                        <div className="md:col-span-6 space-y-4">
                          <h4 className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase flex items-center gap-2">
                            <Eye className="w-3.5 h-3.5 text-neutral-600" />
                            <span>CAMPAIGN DELIVERABLES OUTCOMES</span>
                          </h4>
                          <ul className="space-y-2.5 font-sans text-xs font-light text-neutral-300">
                            {project.details.map((detail, idx) => (
                              <li key={idx} className="flex items-center gap-3">
                                <span className="w-1 h-3 bg-red-600 shrink-0" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Micro-interaction specs sheet footer */}
                      <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[10px] font-mono tracking-widest text-neutral-500 uppercase space-y-2 sm:space-y-0">
                        <div>REF_SPEC_CODE: [911-LUX-CAMPAIGN-0{index + 1}]</div>
                        <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-none">
                          <span>REQUEST INTRO BRIEF (NDA APPLICABLE)</span>
                          <ArrowRight className="w-3.5 h-3.5 text-red-500" />
                        </div>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>
                
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
