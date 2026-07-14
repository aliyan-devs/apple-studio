import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Loader() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    // Elegant timeout to let the premium animation complete before fading out
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showLoader && (
        <motion.div
          key="luxury-loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
        >
          {/* Subtle light background glow for dynamic range */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.01)_0%,transparent_70%)] pointer-events-none" />

          <div className="flex flex-col items-center">
            {/* Apple Luxury Logo Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                transition: { 
                  duration: 1.2, 
                  ease: [0.16, 1, 0.3, 1] 
                }
              }}
              className="relative"
            >
              {/* Apple SVG Logo */}
              <svg 
                className="w-12 h-12 text-black fill-current drop-shadow-[0_2px_10px_rgba(0,0,0,0.03)]" 
                viewBox="0 0 170 170"
              >
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.92-14.36-6.17-3.29-2.7-7.23-7.53-11.82-14.48C28.2 133.17 22 115.15 22 96.11c0-14.34 3.74-26.31 11.22-35.91 7.48-9.61 16.59-14.47 27.32-14.59 5.25-.13 10.66 1.7 16.22 5.51 5.56 3.82 9.5 5.52 11.82 5.11 2.32-.4 6.35-2.22 12.08-5.46 5.73-3.24 10.89-4.73 15.48-4.48 13.62.62 24.1 5.56 31.42 14.81-11.82 7.11-17.58 16.71-17.29 28.81.29 9.87 4.06 18.06 11.3 24.56 7.24 6.5 15.65 9.94 25.24 10.3 1.05 4.38.11 9.49-2.67 15.24zM119.22 9c0 8.01-2.84 15.42-8.51 22.24-5.67 6.81-12.86 11.13-21.56 12.95-.5-10.42 2.66-19.82 9.48-28.2C105.45 7.61 114.28 2.84 119.22 9z" />
              </svg>

              {/* Gentle ambient shimmer/glow surrounding the luxury logo */}
              <motion.div
                animate={{
                  opacity: [0.15, 0.3, 0.15],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-neutral-400/20 blur-xl rounded-full z-[-1]"
              />
            </motion.div>

            {/* Subtitle with highly spaced tracking */}
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: { 
                  duration: 1, 
                  delay: 0.5, 
                  ease: [0.16, 1, 0.3, 1] 
                }
              }}
              className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#86868b] mt-7"
            >
              Designed in California
            </motion.span>

            {/* Minimalist premium progress bar indicator */}
            <div className="w-24 h-[1px] bg-neutral-100 rounded-full mt-6 overflow-hidden relative">
              <motion.div 
                initial={{ left: "-100%" }}
                animate={{ 
                  left: "100%",
                  transition: {
                    duration: 1.8,
                    ease: "easeInOut"
                  }
                }}
                className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-neutral-400 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
