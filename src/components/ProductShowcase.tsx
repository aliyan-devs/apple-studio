import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, ArrowUpRight, CheckCircle2, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/landingData';
import { Product } from '../types';
import ProductModal from './ProductModal';

export default function ProductShowcase() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);

  const handleReserve = (productName: string) => {
    setShowToast(productName);
    setTimeout(() => {
      setShowToast(null);
    }, 4500);
  };

  return (
    <section id="products" className="py-24 sm:py-32 bg-white/30 backdrop-blur-md relative overflow-hidden">
      {/* Decorative peach and rose light leak glows */}
      <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] bg-[#fff5e6] opacity-65 pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] bg-[#fdf2f8] opacity-55 pointer-events-none -z-10" />

      {/* Toast Notification Container */}
      <div className="fixed bottom-8 right-8 z-50 pointer-events-none">
        <AnimatePresence>
          {showToast && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="pointer-events-auto flex items-center gap-4 bg-black/80 backdrop-blur-xl text-white p-5 rounded-[24px] shadow-2xl border border-white/20 max-w-sm"
            >
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-wide">Edition Reserved</h4>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Your custom {showToast} edition has been reserved. Our concierge will contact you shortly.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-20 sm:mb-28">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-[11px] font-mono tracking-[0.3em] text-[#6E6E73] uppercase block mb-3 font-semibold"
          >
            Apple Masterpieces
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-tight text-[#111111]"
          >
            The Permanent Collection
          </motion.h2>
          <div className="w-12 h-[2px] bg-amber-500/30 mx-auto mt-6" />
        </div>

        {/* Alternating Grid List */}
        <div className="space-y-32 md:space-y-48">
          {PRODUCTS.map((product: Product, index: number) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={product.id}
                id={`product-${product.id}`}
                className={`flex flex-col ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-12 lg:gap-20`}
              >
                {/* 1. Large Product Image Column */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full lg:w-1/2"
                >
                  <div className="group relative aspect-[4/3] rounded-[32px] overflow-hidden bg-white/20 border border-white/60 shadow-md hover:shadow-xl transition-all duration-700">
                    {/* Inner glowing amber ambient light */}
                    <div className="absolute inset-0 bg-radial from-amber-500/[0.015] to-transparent pointer-events-none group-hover:scale-105 transition-transform duration-1000" />
                    
                    {/* Elegant subtle glass shine bar overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none z-10" />
                    
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103"
                      referrerPolicy="no-referrer"
                    />

                    {/* Bottom floating colorway indicator tag */}
                    <div className="absolute bottom-6 left-6 z-20 px-4 py-2 rounded-full bg-white/50 backdrop-blur-md border border-white/50 text-[11px] font-mono tracking-wide text-neutral-800 shadow-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      {product.colorway}
                    </div>
                  </div>
                </motion.div>

                {/* 2. Text Specifications Column */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full lg:w-1/2 flex flex-col items-start"
                >
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E73] mb-2 bg-white/50 backdrop-blur-sm border border-white/50 px-3.5 py-1.5 rounded-full">
                    {product.category}
                  </span>
                  
                  <h3 className="text-3xl sm:text-4xl font-display font-medium text-[#111111] tracking-tight mt-3">
                    {product.name}
                  </h3>
                  
                  <p className="text-lg font-display text-amber-600/90 tracking-wide font-light mt-2.5">
                    {product.tagline}
                  </p>
                  
                  <p className="text-base text-[#6E6E73] font-light leading-relaxed mt-5 max-w-lg">
                    {product.description}
                  </p>

                  {/* Core short specs block */}
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-full py-6 my-6 border-y border-black/[0.04]">
                    {product.specs.slice(0, 2).map((spec, i) => (
                      <div key={i}>
                        <span className="text-[10px] font-mono text-[#6E6E73] uppercase tracking-wider block">
                          {spec.label}
                        </span>
                        <span className="text-sm font-medium text-[#111111] mt-0.5 block">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing and Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 w-full">
                    <div className="mr-4">
                      <span className="text-[10px] font-mono text-[#6E6E73] tracking-widest block uppercase">
                        Retail Release
                      </span>
                      <span className="text-2xl font-display font-semibold text-[#111111] tracking-tight">
                        {product.price}
                      </span>
                    </div>

                    <div className="flex gap-3 shrink-0">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="px-6 py-3.5 bg-white/50 backdrop-blur-sm border border-white/50 hover:bg-white/80 text-[#111111] text-xs font-medium rounded-full shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-2"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        View Specs
                      </button>

                      <button
                        onClick={() => handleReserve(product.name)}
                        className="px-6 py-3.5 bg-[#111111] hover:bg-black/90 text-white text-xs font-medium rounded-full shadow-lg hover:shadow-black/10 transition-all duration-300 flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Reserve
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Specifications Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
