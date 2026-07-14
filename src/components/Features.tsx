import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Sparkles, Shield, Sliders, Compass, Infinity } from 'lucide-react';
import { FEATURES } from '../data/landingData';
import { Feature } from '../types';

const iconMap = {
  Cpu,
  Sparkles,
  Shield,
  Sliders,
  Compass,
  Infinity,
};

export default function Features() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="features" className="py-24 sm:py-32 bg-white/40 border-y border-gray-100/80 relative overflow-hidden z-20">
      {/* Decorative peach and rose light leak glows */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] bg-[#fff5e6] opacity-60 pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] bg-[#fdf2f8] opacity-50 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-[11px] font-mono tracking-[0.25em] text-[#6E6E73] uppercase block mb-3 font-semibold"
          >
            Uncompromising Standards
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-tight text-[#111111]"
          >
            Engineering that goes beyond specifications.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-[#6E6E73] mt-4 font-light leading-relaxed max-w-xl"
          >
            We don’t compromise. We strip away the unnecessary noise to focus on tactile satisfaction, physical materials, and pure fluid feedback.
          </motion.p>
        </div>

        {/* Features Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {FEATURES.map((feature: Feature) => {
            const IconComponent = iconMap[feature.iconName];
            return (
              <motion.div
                key={feature.id}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative bg-white/30 border border-white/60 rounded-[28px] p-8 sm:p-10 transition-all duration-500 backdrop-blur-xl shadow-lg shadow-black/[0.015] flex flex-col justify-between min-h-[280px]"
              >
                {/* Accent Background Radial Glow on Hover */}
                <div className="absolute inset-0 rounded-[28px] bg-gradient-to-tr from-[#fff5e6]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white/50 backdrop-blur-sm group-hover:bg-[#111111] border border-white/60 group-hover:border-transparent flex items-center justify-center transition-all duration-500">
                      <IconComponent className="w-5 h-5 text-[#6E6E73] group-hover:text-white transition-colors duration-500" />
                    </div>
                    {feature.badge && (
                      <span className="text-[10px] font-mono text-[#6E6E73] bg-white/50 backdrop-blur-sm border border-white/60 px-3 py-1 rounded-full">
                        {feature.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-display font-medium text-[#111111] mt-8 tracking-tight group-hover:text-black transition-colors">
                    {feature.title}
                  </h3>
                </div>

                <p className="text-sm text-[#6E6E73] mt-4 font-light leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
