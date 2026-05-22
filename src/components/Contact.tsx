import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Instagram, ArrowUp, RefreshCw, Compass, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brief: '',
    type: 'Commission',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [timeStr, setTimeStr] = useState('09:51:41Z');

  // Real-time ticking system clock for Stuttgart / Paris time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utcHours = now.getUTCHours().toString().padStart(2, '0');
      const utcMinutes = now.getUTCMinutes().toString().padStart(2, '0');
      const utcSeconds = now.getUTCSeconds().toString().padStart(2, '0');
      setTimeStr(`${utcHours}:${utcMinutes}:${utcSeconds} UTC`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      brief: '',
      type: 'Commission',
    });
    setStatus('idle');
  };

  const handleScrollTop = () => {
    const target = document.querySelector('#hero');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { label: 'INSTAGRAM', href: '#instagram', icon: Instagram },
    { label: 'BEHANCE', href: '#behance' },
    { label: 'LINKEDIN', href: '#linkedin' },
    { label: 'EMAIL DIRECT', href: 'mailto:inasoualmi@gmail.com', icon: Mail },
  ];

  return (
    <section 
      id="contact" 
      className="relative bg-[#050505] text-white px-6 md:px-12 py-24 md:py-36 overflow-hidden select-none cursor-none border-t border-white/10"
    >
      {/* Subtle background luxury animated grid lines simulating racetrack trajectories */}
      <div className="absolute inset-0 z-0 opacity-[0.035] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M-100,200 Q300,500 800,200 T1700,400"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            animate={{ d: [
              "M-100,200 Q300,500 800,200 T1700,400",
              "M-100,225 Q300,450 800,225 T1700,425",
              "M-100,200 Q300,500 800,200 T1700,400"
            ]}}
            transition={{ repeat: Infinity, duration: 25, ease: 'easeInOut' }}
          />
          <motion.path
            d="M-50,600 Q400,300 900,600 T1800,500"
            fill="none"
            stroke="white"
            strokeWidth="1"
            animate={{ d: [
              "M-50,600 Q400,300 900,600 T1800,500",
              "M-50,575 Q400,350 900,575 T1800,475",
              "M-50,600 Q400,300 900,600 T1800,500"
            ]}}
            transition={{ repeat: Infinity, duration: 30, ease: 'easeInOut', delay: 2 }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-white/10 pb-8 mb-16">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-red-600">[ 06 / CONDUIT ]</span>
            <span className="h-[1.5px] w-8 bg-neutral-800" />
          </div>
          <h2 className="text-lg md:text-xl font-sans font-bold tracking-[0.3em] uppercase text-neutral-400">
            CONNECT CHANNELS
          </h2>
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Block: Modern Luxury Typography and Info Sheet (5 cols) */}
          <div className="lg:col-span-5 space-y-10 text-left">
            <div className="space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-red-600 uppercase font-bold">
                // COMMISSION ENQUIRIES
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight leading-[1.05] text-white uppercase">
                INITIATE THE DESIGN BRIEF
              </h3>
              <p className="text-xs text-neutral-400 font-sans tracking-wide leading-relaxed font-light max-w-sm">
                Whether seeking complete luxury brand strategy, an automotive campaign design direction, or curatorial motorsport content—reach out to arrange a silent consultation briefing.
              </p>
            </div>

            {/* Tactical Info Panel */}
            <div className="border border-white/10 p-6 bg-neutral-950/60 font-mono text-[9px] text-neutral-400 space-y-3">
              <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                <span className="text-neutral-600">INBOUND EMAIL</span>
                <a href="mailto:inasoualmi@gmail.com" className="text-white hover:text-red-500 transition-colors cursor-none">
                  inasoualmi@gmail.com
                </a>
              </div>
              <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                <span className="text-neutral-600">STATIONS LOCATION</span>
                <span className="text-white">PARIS, FRANCE & STUTTGART</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                <span className="text-neutral-600">CURRENT TELEMETRY TIME</span>
                <span className="text-red-500 font-bold">{timeStr}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-neutral-600">AGREEMENT METRICS</span>
                <span className="text-white">NDA COMPLIANCE SYSTEM READY</span>
              </div>
            </div>

            {/* Social Links Loop */}
            <div className="space-y-3">
              <h4 className="text-[9px] font-mono tracking-[0.25em] text-neutral-500 uppercase pb-1.5 border-b border-white/10 w-full">
                OUTBOUND NETWORKS
              </h4>
              <div className="flex flex-wrap gap-4 pt-1">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs text-neutral-400 hover:text-white transition-colors tracking-widest font-mono flex items-center gap-1.5 cursor-none uppercase"
                  >
                    <span>{link.label}</span>
                    {link.label === 'INSTAGRAM' && <Instagram className="w-3 h-3 text-red-600" />}
                    {link.label === 'EMAIL DIRECT' && <Mail className="w-3 h-3 text-neutral-500" />}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Block: Elegant Inquiry Form Panel (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-950 border border-white/10 p-6 md:p-8 relative">
            
            {/* Corner styling guides for expensive luxury touch */}
            <span className="absolute top-0 right-0 w-3 h-[1.5px] bg-red-600" />
            <span className="absolute top-0 right-0 w-[1.5px] h-3 bg-red-600" />

            <AnimatePresence mode="wait">
              {status !== 'success' ? (
                <motion.form 
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase pb-3 border-b border-white/10 flex justify-between">
                    <span>TRANSMISSION SHEET: 911-CONTACT</span>
                    <span className="text-red-600">// CONDUIT_ROUTE</span>
                  </div>

                  {/* Commission / Partnership selector */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
                      INQUIRY_METHOD TYPE
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Commission', 'Visual Strategy'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setFormData({ ...formData, type: t })}
                          className={`py-3 text-[10px] font-mono tracking-widest uppercase transition-all duration-300 rounded-none cursor-none ${
                            formData.type === t 
                              ? 'border border-red-600 bg-red-950/10 text-white font-bold' 
                              : 'border border-white/10 text-neutral-500 hover:border-white/20 bg-transparent'
                          }`}
                        >
                          // {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name-input" className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
                        REPRESENTATIVE_NAME *
                      </label>
                      <input
                        id="name-input"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Porsche PR Team / Stuttgart"
                        className="w-full bg-black/50 border border-white/10 focus:border-white/30 focus:outline-none p-4.5 font-sans text-xs text-white placeholder-neutral-700 rounded-none tracking-wide cursor-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email-input" className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
                        SECURE_EMAIL_ROUTE *
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="representative@domain.com"
                        className="w-full bg-black/50 border border-white/10 focus:border-white/30 focus:outline-none p-4.5 font-sans text-xs text-white placeholder-neutral-700 rounded-none tracking-wide cursor-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="brief-input" className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
                        BRIEFING DESCRIPTION / INTENT
                      </label>
                      <textarea
                        id="brief-input"
                        rows={4}
                        value={formData.brief}
                        onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                        placeholder="Outline the scope, estimated timing constraints, or visual reference benchmarks..."
                        className="w-full bg-black/50 border border-white/10 focus:border-white/30 focus:outline-none p-4.5 font-sans text-xs text-white placeholder-neutral-700 rounded-none tracking-wide leading-relaxed cursor-none resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full py-4.5 border border-red-600 bg-red-950/25 text-white hover:bg-red-600/30 transition-all duration-300 text-[10.5px] font-mono tracking-[0.3em] font-bold uppercase flex items-center justify-center gap-2 cursor-none"
                    >
                      {status === 'sending' ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>CONNECTING SECURE ROUTE...</span>
                        </>
                      ) : (
                        <>
                          <span>X-FILER TRANSMIT SHEET</span>
                          <ArrowRight className="w-4 h-4 text-red-500" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  className="space-y-6 text-left py-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex items-center gap-3 text-red-500">
                    <Compass className="w-6 h-6 animate-pulse" />
                    <h4 className="text-sm font-mono tracking-widest font-black uppercase">
                      TRANSMISSION SUCCESSFUL
                    </h4>
                  </div>

                  {/* Receipt code style */}
                  <div className="border border-white/10 p-5 bg-black font-mono text-[9px] text-neutral-400 space-y-3">
                    <div className="text-red-500 text-[8px] font-bold">// SECURE TRANSMISSION VALIDATE</div>
                    <p>TRANSMITTED TO: inasoualmi@gmail.com</p>
                    <p>RECEIPTIENT REPRESENTATIVE: {formData.name}</p>
                    <p>CLASSIFICATION METRIC: {formData.type}</p>
                    <p>TIMESTAMP SEC: {new Date().toISOString()}</p>
                    <p className="text-neutral-500 text-[8px] italic">
                      "Thank you for reaching out. Inas Oualmi or a representing associate will verify and lock parameters on your submission within the next 12 hours."
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="py-3 px-6 border border-white/10 hover:border-white text-neutral-400 hover:text-white text-[9.5px] font-mono tracking-widest uppercase transition-all duration-300 cursor-none"
                    >
                      TRANSMIT ANOTHER RECEIPT
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Global Footer Sub-Block */}
        <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[9.5px] font-mono text-neutral-500 tracking-widest uppercase space-y-4 md:space-y-0 text-left w-full relative">
          <div>
            © 2026 INAS OUALMI. ALL RIGHTS RESERVED SECTIONS.
          </div>
          <div className="flex items-center gap-2">
            <span>STUTTGART INFLUENCE // MOTORSPORT</span>
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
          </div>
          <div>
            <button
              onClick={handleScrollTop}
              className="flex items-center gap-2 text-neutral-400 hover:text-white cursor-none uppercase"
              aria-label="Scroll to home screen"
            >
              <span>RESET TO GRID START</span>
              <ArrowUp className="w-3.5 h-3.5 text-red-600 animate-bounce" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
