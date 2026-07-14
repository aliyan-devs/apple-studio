import React from 'react';
import { motion } from 'motion/react';
import { STATS } from '../data/landingData';

export default function Stats() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white/30 backdrop-blur-md border-t border-b border-gray-100/80 relative overflow-hidden z-30">
      {/* Soft decorative light leak background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-radial from-[#fff5e6]/20 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between border-l border-gray-100/50 pl-6 first:border-l-0"
            >
              <div>
                {/* Large minimal counter numbers with Space Grotesk / display typography */}
                <span className="text-5xl sm:text-6xl font-display font-bold tracking-tighter text-[#111111] block mb-2">
                  {stat.value}
                </span>
                
                <span className="text-[11px] font-mono tracking-[0.2em] text-[#6E6E73] uppercase block mb-3.5 font-semibold">
                  {stat.label}
                </span>
              </div>

              <p className="text-sm text-[#6E6E73] font-light leading-relaxed pr-4">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
