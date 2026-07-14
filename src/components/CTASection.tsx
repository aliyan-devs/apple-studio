import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, CheckCircle, Mail } from 'lucide-react';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setIsSubmitted(false);
    }, 4500);
  };

  return (
    <section className="py-24 sm:py-32 bg-white/30 backdrop-blur-md px-6 relative overflow-hidden z-20">
      {/* Decorative peach and rose light leak glows */}
      <div className="absolute top-[30%] left-[-15%] w-[550px] h-[550px] rounded-full blur-[120px] bg-[#fff5e6] opacity-60 pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-15%] w-[550px] h-[550px] rounded-full blur-[120px] bg-[#fdf2f8] opacity-50 pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-black/85 backdrop-blur-2xl rounded-[40px] px-8 py-20 sm:p-24 overflow-hidden text-center text-white border border-white/15 shadow-[0_40px_80px_rgba(0,0,0,0.3)]"
        >
          {/* Subtle Deep Space/Luxury Glowing Orbs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-radial from-amber-500/[0.06] to-transparent blur-3xl pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-[300px] h-[300px] rounded-full bg-radial from-rose-500/[0.04] to-transparent blur-3xl pointer-events-none" />

          {/* Foreground Content */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-[11px] font-mono tracking-[0.3em] text-neutral-400 uppercase block mb-4">
              Strictly Limited Release
            </span>

            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight leading-tight">
              Begin your journey <br />
              into tactile technology.
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 font-light mt-6 leading-relaxed max-w-lg mx-auto">
              Each Apple device is custom-calibrated, serial-numbered, and delivered in sustainable premium packaging with custom certificate credentials.
            </p>

            {/* Newsletter Subscription or Reserve form */}
            <div className="mt-12 max-w-md mx-auto">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row gap-3 bg-[#FAFAFA]/5 p-2 rounded-full border border-white/10 hover:border-white/20 transition-colors duration-300 backdrop-blur-md"
                  >
                    <div className="flex items-center gap-3 px-4 py-2 sm:py-0 flex-1">
                      <Mail className="w-4 h-4 text-neutral-400" />
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-transparent text-sm font-light text-white placeholder-neutral-500 focus:outline-none w-full"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3.5 bg-white text-black hover:bg-neutral-100 text-xs font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shrink-0"
                    >
                      Request Invite
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center gap-3 bg-neutral-900 border border-amber-500/20 py-8 px-6 rounded-3xl"
                  >
                    <CheckCircle className="w-8 h-8 text-amber-400 animate-pulse" />
                    <h4 className="text-base font-medium tracking-wide">Invitation Requested</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed text-center">
                      We have logged your application. A digital concierge token has been dispatched to your email address.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Release Status */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] font-mono text-neutral-400">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Next Dispatch: July 2026</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Availability: 120 Units Left</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
