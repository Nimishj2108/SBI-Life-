import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandMark } from './BrandMark';

interface NamastePreloaderProps {
  visible: boolean;
  onFinish: () => void;
}

export const NamastePreloader: React.FC<NamastePreloaderProps> = ({ visible, onFinish }) => {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onFinish();
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="namaste-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          onClick={onFinish}
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center cursor-pointer select-none px-6"
          role="dialog"
          aria-label="Welcome to Protection Compass"
        >
          {/* Subtle decorative soft curve echoing modern fintech aesthetic */}
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-50"
            aria-hidden="true"
          >
            <path
              d="M-80 220 C 240 120, 480 420, 820 260 S 1300 80, 1520 180"
              stroke="#00A9E0"
              strokeOpacity="0.18"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M-60 680 C 280 560, 560 820, 960 660 S 1320 500, 1520 620"
              stroke="#014C90"
              strokeOpacity="0.12"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>

          <div className="relative flex flex-col items-center text-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-hindi text-7xl sm:text-8xl lg:text-[116px] font-bold tracking-tight text-[#08275E] leading-none block">
                नमस्ते
              </span>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-1 w-24 rounded-full bg-[#B00061] origin-center"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="text-lg sm:text-xl font-semibold text-[#475569] tracking-tight"
            >
              Welcome to Protection Compass.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.85 }}
              className="pt-2"
            >
              <BrandMark />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.15 }}
              className="text-xs font-medium text-[#94A3B8] pt-4"
            >
              From Policy Purchase to Actual Protection · Click anywhere to skip
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
