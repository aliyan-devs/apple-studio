import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, Volume2, VolumeX, RotateCcw } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoModal({ isOpen, onClose }: VideoModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(24); // mock starting progress percentage

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Blur overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-2xl"
            onClick={onClose}
          />

          {/* Player Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden bg-[#111111] border border-white/10 shadow-2xl z-10 flex flex-col justify-between"
          >
            {/* Header/Close bar */}
            <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent z-20">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-xs font-mono tracking-widest text-white/80 uppercase">
                  Aura Series Film : Tactile Genesis
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-300 border border-white/5"
                aria-label="Close brand film"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mock Cinematic Video Frame Screen */}
            <div className="relative flex-1 flex items-center justify-center overflow-hidden">
              {/* Premium cinematic background loop placeholder */}
              <div className="absolute inset-0 bg-radial from-[#111111] via-[#111111] to-[#0a0a0a]" />
              
              <motion.div 
                animate={{ 
                  scale: isPlaying ? [1, 1.05, 1] : 1,
                  opacity: isPlaying ? 0.8 : 0.4
                }}
                transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-rose-500/5 to-transparent blur-2xl" 
              />

              {/* Central play status layer */}
              <AnimatePresence>
                {!isPlaying && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center shadow-2xl z-10 cursor-pointer"
                    onClick={() => setIsPlaying(true)}
                  >
                    <Play className="w-6 h-6 fill-black ml-1 stroke-none" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Overlay subtitles */}
              <div className="absolute bottom-20 left-12 right-12 text-center z-10 pointer-events-none">
                <p className="text-white text-base sm:text-lg font-light tracking-wide max-w-xl mx-auto drop-shadow-md">
                  {isPlaying 
                    ? "“Engineering that doesn't scream. It whispers.”" 
                    : "Film Paused"
                  }
                </p>
              </div>
            </div>

            {/* Custom Cinema Player Control Bar */}
            <div className="p-6 bg-gradient-to-t from-black/90 to-transparent z-20">
              {/* Progress Slider */}
              <div 
                className="w-full h-1 bg-white/20 hover:h-1.5 rounded-full cursor-pointer transition-all mb-5 relative"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  setProgress(Math.round((clickX / rect.width) * 100));
                }}
              >
                <div 
                  className="absolute top-0 left-0 h-full bg-amber-400 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Play buttons & Volume */}
              <div className="flex items-center justify-between text-white/80">
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="hover:text-white transition-colors"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>

                  <button
                    onClick={() => setProgress(0)}
                    className="hover:text-white transition-colors"
                    title="Replay"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <span className="text-xs font-mono">
                    0:{(Math.floor(progress * 0.45))} / 0:45
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="hover:text-white transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-white/50 hidden sm:inline">
                    7.1 Spatial Surround
                  </span>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
