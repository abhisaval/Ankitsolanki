import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { shouldSkipPreloader } from '../utils/portfolioLogic';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !shouldSkipPreloader(window.location.search, reduced);
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    let current = 0;
    const timer = window.setInterval(() => {
      current += Math.floor(Math.random() * 14) + 10;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(timer);
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 260);
      } else {
        setProgress(current);
      }
    }, 65);

    return () => window.clearInterval(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#05050A] p-8 md:p-14"
        >
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium tracking-wide text-slate-200">Ankit Solanki</span>
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete();
              }}
              className="text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg border border-white/10"
            >
              Skip Intro
            </button>
          </div>

          <div className="flex flex-col items-center justify-center gap-5">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center w-24 h-24 rounded-2xl border border-white/10 bg-white/[0.03]"
            >
              <span className="font-display text-3xl font-bold tracking-tight accent-gradient-text">
                AS
              </span>
            </motion.div>
            <p className="text-sm text-slate-400 tracking-wide">
              Hospital Systems · Video Editing · Web Development
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="text-xs text-slate-500">Loading Portfolio Experience</span>
              <span className="font-mono-tabular text-4xl md:text-6xl font-bold text-white">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <motion.div
                className="h-full accent-gradient-bg origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
