import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Play, ChevronDown } from 'lucide-react';
import appleWatchImg from '../assets/images/apple_watch_series_8_permanent_1784067197291.jpg';
import ipadProImg from '../assets/images/ipad_pro_permanent_1784067298244.jpg';
import iphoneImg from '../assets/images/iphone_14_pro_max_permanent_1784066996578.jpg';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax mouse position tracker
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for high-end feel
  const springX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  // Transforms for different layers of parallax
  const bgX = useTransform(springX, [-300, 300], [-15, 15]);
  const bgY = useTransform(springY, [-300, 300], [-15, 15]);

  const leftX = useTransform(springX, [-300, 300], [-35, -5]);
  const leftY = useTransform(springY, [-300, 300], [-20, 20]);

  const rightX = useTransform(springX, [-300, 300], [5, 35]);
  const rightY = useTransform(springY, [-300, 300], [-20, 20]);

  const centerX = useTransform(springX, [-300, 300], [-10, 10]);
  const centerY = useTransform(springY, [-300, 300], [-10, 10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = e.clientX - left - width / 2;
      const y = e.clientY - top - height / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [mouseX, mouseY]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative h-screen min-h-[700px] sm:min-h-[800px] md:min-h-[900px] flex flex-col justify-between items-center overflow-x-hidden overflow-y-visible bg-white pt-24 sm:pt-28 pb-0 px-6"
    >
      {/* Layered ambient glow: peach + gold + lavender for premium depth */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[170%] sm:w-[140%] md:w-[120%] h-[65%] bg-[radial-gradient(ellipse_at_bottom,rgba(251,146,110,0.65)_0%,rgba(253,186,140,0.45)_35%,rgba(254,215,190,0.2)_60%,rgba(255,255,255,0)_80%)] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-[30%] w-[55%] h-[45%] bg-[radial-gradient(ellipse_at_bottom,rgba(214,178,120,0.35)_0%,rgba(255,255,255,0)_70%)] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-[30%] w-[55%] h-[45%] bg-[radial-gradient(ellipse_at_bottom,rgba(180,150,214,0.3)_0%,rgba(255,255,255,0)_70%)] pointer-events-none -z-10" />

      {/* Subtle film-grain texture for a premium print-like finish */}
      <div
        className="absolute inset-0 pointer-events-none -z-10 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Hero Header Text */}
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center select-none z-10 pt-4 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#a8763e]/25 bg-gradient-to-b from-[#fdf6ec] to-[#faf0dc] mb-5 shadow-[0_2px_10px_rgba(168,118,62,0.12)]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#a8763e] animate-pulse" />
          <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.2em] uppercase text-[#a8763e]">
            Introducing the future
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, filter: 'blur(10px)', y: 30 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl md:text-[76px] font-display font-bold tracking-tighter bg-gradient-to-b from-[#2b2b2d] to-[#0a0a0b] bg-clip-text text-transparent leading-[1.08] mb-3 drop-shadow-sm"
        >
          Apple
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-[20px] sm:text-[24px] md:text-[28px] text-[#3a3a3c] font-medium max-w-2xl leading-tight mx-auto tracking-tight"
        >
          Lovable. Drawable. Magical.
        </motion.p>

        {/* Call to Action (Single Rounded pill button: Learn more) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-row flex-wrap items-center justify-center gap-3.5 mt-7"
        >
          <motion.a
            href="#products"
            whileHover={{ scale: 1.03, boxShadow: '0 12px 30px rgba(0,0,0,0.28)' }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-gradient-to-b from-[#2c2c2e] to-[#0a0a0b] text-white text-[13px] font-medium tracking-tight rounded-full transition-all duration-300 flex items-center gap-1 group shadow-[0_8px_20px_rgba(0,0,0,0.18)] ring-1 ring-white/10"
          >
            Learn more
            <span className="text-white/80 group-hover:text-white group-hover:translate-x-0.5 transition-transform duration-300 ml-1 font-mono">&gt;</span>
          </motion.a>

          <motion.a
            href="#film"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-white/60 backdrop-blur-sm text-[#1d1d1f] text-[13px] font-medium tracking-tight rounded-full transition-all duration-300 flex items-center gap-2 group border border-black/10 shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:bg-white"
          >
            <Play className="w-3 h-3 fill-current" strokeWidth={0} />
            Watch the film
          </motion.a>
        </motion.div>
      </div>

      {/* 3D Floating Devices Showcase (Occupies lower 50-60% of viewport with generous whitespace above) */}
      <div className="w-[340px] sm:w-[500px] md:w-[680px] lg:w-[800px] h-[46vh] sm:h-[48vh] md:h-[50vh] min-h-[280px] sm:min-h-[380px] md:min-h-[460px] relative flex items-end justify-center select-none z-20 mt-auto pt-8 sm:pt-10 overflow-visible mb-0">

        {/* Left Device: Smartwatch (Smaller, tilted outward like a fanned card) */}
        <motion.div
          style={{ x: leftX, y: leftY, rotate: -7 }}
          initial={{ opacity: 0, scale: 0.85, x: -120, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-[2%] sm:left-[5%] bottom-0 w-[100px] sm:w-[145px] md:w-[180px] lg:w-[210px] h-[80%] rounded-[32px] bg-gradient-to-b from-[#1a1a1c] to-[#050505] p-[4px] sm:p-[6px] shadow-[0_30px_70px_-10px_rgba(0,0,0,0.4),0_10px_25px_-5px_rgba(214,178,120,0.15)] border border-white/10 z-10 origin-bottom flex-shrink-0 cursor-pointer overflow-hidden"
        >
          {/* Inner Screen */}
          <div className="w-full h-full rounded-[28px] overflow-hidden relative bg-black">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none z-20" />
            <motion.div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{ background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.25) 45%, transparent 60%)' }}
              initial={{ x: '-120%' }}
              animate={{ x: '120%' }}
              transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut', delay: 1.5 }}
            />
            <img
              src={appleWatchImg}
              alt="Apple Watch Series 8"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* Right Device: Tablet (Smaller, tilted outward like a fanned card) */}
        <motion.div
          style={{ x: rightX, y: rightY, rotate: 7 }}
          initial={{ opacity: 0, scale: 0.85, x: 120, rotate: 10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-[2%] sm:right-[5%] bottom-0 w-[115px] sm:w-[165px] md:w-[200px] lg:w-[235px] h-[76%] rounded-[36px] bg-gradient-to-b from-[#1a1a1c] to-[#050505] p-[5px] sm:p-[7px] shadow-[0_30px_70px_-10px_rgba(0,0,0,0.4),0_10px_25px_-5px_rgba(120,150,214,0.15)] border border-white/10 z-10 origin-bottom flex-shrink-0 cursor-pointer overflow-hidden"
        >
          {/* Inner Screen */}
          <div className="w-full h-full rounded-[30px] overflow-hidden relative bg-black">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none z-20" />
            <motion.div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{ background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.25) 45%, transparent 60%)' }}
              initial={{ x: '-120%' }}
              animate={{ x: '120%' }}
              transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut', delay: 2 }}
            />
            <img
              src={ipadProImg}
              alt="iPad Pro"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* Center Device: Smartphone (Largest, on top, upright) */}
        <motion.div
          style={{ x: centerX, y: centerY }}
          initial={{ opacity: 0, scale: 0.8, y: 140, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 w-[130px] sm:w-[185px] md:w-[225px] lg:w-[265px] h-[98%] rounded-[44px] bg-gradient-to-b from-[#1e1e20] to-[#050505] p-[5px] sm:p-[7px] shadow-[0_50px_100px_-15px_rgba(0,0,0,0.5),0_15px_40px_-8px_rgba(180,120,214,0.2)] border border-white/10 flex-shrink-0 cursor-pointer overflow-hidden"
        >
          {/* Inner Screen */}
          <div className="w-full h-full rounded-[38px] overflow-hidden relative bg-black">
            {/* Dynamic Island Screen Cutout for realistic smartphone style */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-black rounded-full z-30 pointer-events-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none z-20" />
            <motion.div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{ background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.3) 45%, transparent 60%)' }}
              initial={{ x: '-120%' }}
              animate={{ x: '120%' }}
              transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut', delay: 1 }}
            />
            <img
              src={iphoneImg}
              alt="iPhone 14 Pro Max"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}