import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('CALIBRATING OPTICS');

  useEffect(() => {
    // Stage progress update
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        // Random incremental tick
        const step = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(prev + step, 100);
        
        // Change text phase based on progress
        if (next > 80) {
          setPhase('FINALISING STYLING MATRIX');
        } else if (next > 50) {
          setPhase('LOADING DYNAMIC TEXTURES');
        } else if (next > 25) {
          setPhase('ESTABLISHING RACER GRID');
        }
        
        return next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black z-50 flex flex-col justify-between p-8 md:p-16 select-none"
        initial={{ opacity: 1 }}
        exit={{ 
          y: '-100%',
          transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } 
        }}
      >
        {/* Top Header */}
        <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-mono text-neutral-500">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            SYSTEM PROTOCOL: 911-LUX
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            LAUNCHING DIGITAL STAGE
          </motion.span>
        </div>

        {/* Center Title and Counter */}
        <div className="flex flex-col items-start gap-4">
          <div className="overflow-hidden">
            <motion.h1
              className="text-3xl md:text-5xl lg:text-7xl font-sans tracking-[0.3em] font-bold text-white uppercase text-left leading-none"
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              INAS OUALMI
            </motion.h1>
          </div>
          
          <div className="overflow-hidden">
            <motion.p
              className="text-xs md:text-sm font-sans tracking-[0.15em] text-neutral-400 uppercase leading-none mt-1"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Motorsport Culture & Creative Direction
            </motion.p>
          </div>
        </div>

        {/* Footer Metrics */}
        <div className="font-mono flex flex-col md:flex-row md:justify-between items-start md:items-end gap-6 md:gap-0">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping" />
              <span className="text-xs text-neutral-300 tracking-[0.15em]">{phase}</span>
            </div>
            <div className="w-48 bg-neutral-900 h-[1px] relative overflow-hidden mt-1">
              <motion.div 
                className="absolute top-0 left-0 bg-red-600 h-full"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div className="text-[10px] tracking-widest text-neutral-500 uppercase leading-none mb-2">
              PRECISION_TELEMETRY
            </div>
            <div className="text-6xl md:text-8xl tracking-tighter text-white font-extrabold flex items-baseline select-none">
              <span className="tabular-nums">
                {progress.toString().padStart(3, '0')}
              </span>
              <span className="text-xl md:text-2xl text-red-600 font-normal ml-2">%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
