import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Cpu, Sliders } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-[#111111]/30 backdrop-blur-2xl"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-white/70 border border-white/80 backdrop-blur-2xl rounded-[32px] shadow-[0_30px_60px_rgba(0,0,0,0.15)] max-w-2xl w-full overflow-hidden z-10 flex flex-col md:flex-row"
          >
            {/* Left: Product Image Column */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-white/30 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-white/40">
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-md">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[10px] font-mono tracking-widest text-amber-300 uppercase block mb-1 font-bold">
                    {product.category}
                  </span>
                  <span className="text-lg font-display font-semibold">
                    {product.name}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Technical Specifications */}
            <div className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-between relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/50 backdrop-blur-sm border border-white/60 hover:bg-white/80 transition-colors z-30"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 text-[#111111]" />
              </button>

              <div>
                <span className="text-[11px] font-mono tracking-[0.2em] text-[#6E6E73] uppercase block mb-1">
                  Technical Architecture
                </span>
                <h3 className="text-2xl font-display font-semibold text-[#111111] mb-6">
                  Specifications
                </h3>

                {/* Specs Table */}
                <div className="space-y-4">
                  {product.specs.map((spec, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-baseline py-2.5 border-b border-black/[0.03] text-sm"
                    >
                      <span className="text-[#6E6E73] font-light">{spec.label}</span>
                      <span className="text-[#111111] font-medium font-mono text-xs text-right pl-4">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Purchase/Reserve button in modal */}
              <div className="mt-8 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#6E6E73] block font-mono uppercase tracking-wider">Pricing Tier</span>
                  <span className="text-xl font-display font-semibold text-[#111111]">
                    {product.price}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-[#111111] hover:bg-black/90 text-white text-xs font-medium rounded-full shadow-md"
                >
                  Reserve Edition
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
