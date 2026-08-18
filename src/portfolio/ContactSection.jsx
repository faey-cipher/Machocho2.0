import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// eslint-disable-next-line no-unused-vars
void motion;
import { Mail, MessageCircle, ArrowRight, ArrowUpRight } from 'lucide-react';

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-24 md:py-36 relative overflow-hidden bg-transparent">
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FF007F]/25 blur-[130px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-lg mx-auto"
        >
          {/* Main Heading with Serif Typography and Pink Italic Accent */}
          <h2 
            className="font-serif font-bold text-white leading-[0.95] tracking-tight" 
            style={{ fontSize: 'clamp(2.75rem, 8vw, 5.5rem)' }}
          >
            Let's <br />
            make <br />
            <span className="italic font-normal text-[#f349dc] block mt-1">
              something
            </span>
            <span className="italic font-normal text-[#ff33cc] block">
              together.
            </span>
          </h2>

          {/* Description Text */}
          <p className="text-zinc-400 text-base md:text-lg mt-8 max-w-md mx-auto leading-relaxed font-normal">
            Bookings, interviews, collaborations — drop a line and I'll get back within 48 hours.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          {/* Email */}

              <motion.a
                    href="mailto:machochosarafinaO.com"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.25, duration: 0.6 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative flex flex-col justify-between p-7 rounded-3xl overflow-hidden
                              bg-card/60 backdrop-blur-md text-white border border-white/10
                              hover:border-[#fa43d2] hover:shadow-[0_0_30px_rgba(255,42,133,0.35)]
                              transition-all duration-300 w-full max-w-sm"
                  >

                    {/* Top Header Row: Icon on left, Arrow on right */}
                          <div className="flex items-start justify-between w-full mb-8">
                            {/* Pink Gradient App Icon */}
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#ec4899] via-[#f43fd6] to-[#fb7185] flex items-center justify-center shadow-lg shadow-pink-500/25">
                              <Mail className="w-7 h-7 text-white stroke-[2]" />
                            </div>

                            {/* Top Right Arrow Transition */}
                            <div className="relative w-6 h-6 flex items-center justify-center text-zinc-400 group-hover:text-[#ff2a85] transition-colors duration-300 mt-1">
                              <ArrowUpRight className="w-6 h-6 absolute transition-all duration-300 group-hover:opacity-0 group-hover:scale-75" />
                              <ArrowRight className="w-6 h-6 absolute transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:scale-110" />
                            </div>
                          </div>

                          {/* Main Text Content Below Header */}
                          <div className="flex flex-col gap-2">
                            <span className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
                              E M A I L
                            </span>

                            {/* Email with Serif Font and Neon Pink Color */}
                            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#ff3385] tracking-tight leading-tight break-words">
                              machochosarafinaO@gmail.com
                            </h3>

                            <p className="text-sm text-zinc-400 leading-relaxed mt-2">
                              For press, bookings &amp; long-form pitches.
                            </p>
                          </div>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/254114049504"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.35, duration: 0.6 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex flex-col justify-between p-7 rounded-3xl overflow-hidden
                            bg-card/60 backdrop-blur-md text-white border border-white/10
                            hover:border-[#ff2a85] hover:shadow-[0_0_30px_rgba(255,42,133,0.35)]
                            transition-all duration-300 w-full max-w-sm"
                >
                  {/* Top Header Row: Pink Gradient App Icon & Arrow Transition */}
                  <div className="flex items-start justify-between w-full mb-8">
                    {/* Pink Gradient Container for WhatsApp Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#ec4899] via-[#f43faf] to-[#fb7185] flex items-center justify-center shadow-lg shadow-pink-500/25">
                      <MessageCircle className="w-7 h-7 text-white stroke-[2]" />
                    </div>

                    {/* Top-Right Arrow (Transitions from Up-Right to Right on hover) */}
                    <div className="relative w-6 h-6 flex items-center justify-center text-zinc-400 group-hover:text-[#ff2a85] transition-colors duration-300 mt-1">
                      <ArrowUpRight className="w-6 h-6 absolute transition-all duration-300 group-hover:opacity-0 group-hover:scale-75" />
                      <ArrowRight className="w-6 h-6 absolute transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Main Content Section */}
                  <div className="flex flex-col gap-2">
                    {/* Sub-label */}
                    <span className="text-xs font-semibold tracking-[0.25em] text-zinc-400 uppercase">
                      W H A T S A P P
                    </span>

                    {/* Phone Number with Serif Typography and Hot Pink Hover Transition */}
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white group-hover:text-[#ff3385] tracking-tight leading-tight transition-colors duration-300 break-words">
                      +254 114049504
                    </h3>

                    {/* Description Copy */}
                    <p className="text-sm text-zinc-400 leading-relaxed mt-2">
                      Fastest for quick chats &amp; on-set messages.
                    </p>
                  </div>
          </motion.a>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-7 pt-4 border-t border-border text-xs text-muted-foreground"
        >
          © {new Date().getFullYear()} Sarafina Machocho. All rights reserved.
        </motion.p>
      </div>
    </section>
  );
}