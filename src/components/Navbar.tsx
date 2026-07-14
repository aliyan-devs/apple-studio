import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Disc } from 'lucide-react';
import { NAV_LINKS } from '../data/landingData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 h-14 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-black/[0.04] shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-5xl mx-auto h-full px-6 md:px-12 flex items-center justify-between">
          {/* Elegant Minimalist Apple/Aura Logo */}
          <a
            href="#home"
            className="flex items-center gap-1.5 text-[#111111] hover:opacity-80 transition-opacity"
          >
            <svg className="w-[18px] h-[18px] text-black fill-current" viewBox="0 0 170 170">
              <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.92-14.36-6.17-3.29-2.7-7.23-7.53-11.82-14.48C28.2 133.17 22 115.15 22 96.11c0-14.34 3.74-26.31 11.22-35.91 7.48-9.61 16.59-14.47 27.32-14.59 5.25-.13 10.66 1.7 16.22 5.51 5.56 3.82 9.5 5.52 11.82 5.11 2.32-.4 6.35-2.22 12.08-5.46 5.73-3.24 10.89-4.73 15.48-4.48 13.62.62 24.1 5.56 31.42 14.81-11.82 7.11-17.58 16.71-17.29 28.81.29 9.87 4.06 18.06 11.3 24.56 7.24 6.5 15.65 9.94 25.24 10.3 1.05 4.38.11 9.49-2.67 15.24zM119.22 9c0 8.01-2.84 15.42-8.51 22.24-5.67 6.81-12.86 11.13-21.56 12.95-.5-10.42 2.66-19.82 9.48-28.2C105.45 7.61 114.28 2.84 119.22 9z" />
            </svg>
          </a>

          {/* Desktop Navigation - Clean & exact like reference */}
          <div className="hidden md:flex items-center gap-10">
            <a
              href="#products"
              className="text-[12px] tracking-tight text-[#1d1d1f] hover:opacity-70 transition-opacity"
            >
              Store
            </a>
            <a
              href="#features"
              className="text-[12px] tracking-tight text-[#1d1d1f] hover:opacity-70 transition-opacity"
            >
              Only on Apple
            </a>
          </div>

          {/* CTA Right button */}
          <div className="hidden md:flex items-center">
            <motion.a
              href="#collections"
              whileTap={{ scale: 0.98 }}
              className="px-3.5 py-1.5 bg-[#1d1d1f] hover:bg-[#2d2d2f] text-white text-[11px] font-normal tracking-tight rounded-full transition-colors duration-300 shadow-sm"
            >
              Get Started
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 md:hidden text-[#1d1d1f] focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white md:hidden flex flex-col justify-center px-10"
          >
            <div className="flex flex-col gap-8 text-left">
              <a
                href="#products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-4xl font-display font-medium text-[#111111]"
              >
                Store
              </a>
              <a
                href="#features"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-4xl font-display font-medium text-[#111111]"
              >
                Only on Apple
              </a>
              <a
                href="#collections"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-6 inline-block py-3 text-center bg-[#1d1d1f] text-white text-sm font-medium rounded-full shadow-lg"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
