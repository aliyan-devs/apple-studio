import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/landingData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="py-24 sm:py-32 bg-white/40 border-y border-gray-100/80 relative overflow-hidden select-none">
      {/* Decorative ambient glowing backdrops from Frosted Glass Theme */}
      <div className="absolute -top-[50px] -left-[100px] w-[450px] h-[450px] rounded-full blur-[100px] bg-[#fff5e6] opacity-70 pointer-events-none -z-10" />
      <div className="absolute -bottom-[50px] -right-[100px] w-[450px] h-[450px] rounded-full blur-[100px] bg-[#fdf2f8] opacity-60 pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] font-mono tracking-[0.3em] text-[#6E6E73] uppercase block mb-3"
          >
            Sovereign Commendations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#111111]"
          >
            What the experts say.
          </motion.h2>
        </div>

        {/* Carousel Slider */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full bg-white/60 border border-white/80 backdrop-blur-xl rounded-[32px] p-8 sm:p-12 shadow-xl shadow-black/[0.015] border-black/[0.02] flex flex-col sm:flex-row gap-8 sm:gap-10 items-center sm:items-start"
            >
              {/* Huge Custom Avatar Container */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-white shadow-md relative">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-[#111111] text-white p-2 rounded-full shadow-md flex items-center justify-center">
                  <Quote className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Review Copy */}
              <div className="flex-1 flex flex-col justify-between text-center sm:text-left h-full">
                <div>
                  {/* Stars Rating */}
                  <div className="flex items-center justify-center sm:justify-start gap-1 mb-4">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
                    ))}
                    <span className="text-[10px] font-mono text-[#6E6E73] ml-2 tracking-widest uppercase">
                      5.0 rating
                    </span>
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg sm:text-xl font-light text-[#111111] leading-relaxed italic">
                    "{current.quote}"
                  </blockquote>
                </div>

                {/* Author Info */}
                <div className="mt-8 border-t border-black/[0.03] pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <cite className="not-italic text-base font-display font-medium text-[#111111] block">
                      {current.name}
                    </cite>
                    <span className="text-xs text-[#6E6E73] font-light mt-0.5 block">
                      {current.role}, <span className="font-normal">{current.company}</span>
                    </span>
                  </div>

                  {/* Left / Right Indicators */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handlePrev}
                      className="p-3 bg-white hover:bg-[#111111] border border-black/[0.03] hover:border-transparent rounded-full shadow-sm hover:shadow-md hover:text-white transition-all duration-300"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    
                    <span className="text-xs font-mono text-[#6E6E73] w-12 text-center select-none">
                      {activeIndex + 1} / {TESTIMONIALS.length}
                    </span>

                    <button
                      onClick={handleNext}
                      className="p-3 bg-white hover:bg-[#111111] border border-black/[0.03] hover:border-transparent rounded-full shadow-sm hover:shadow-md hover:text-white transition-all duration-300"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Progress Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > activeIndex ? 1 : -1);
                setActiveIndex(index);
              }}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === activeIndex ? 'w-8 bg-[#111111]' : 'w-2 bg-neutral-300 hover:bg-neutral-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
