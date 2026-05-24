import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react';

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-primary/8 blur-[80px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Get in Touch</span>
          <h2 className="font-serif font-bold mt-4 leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}>
            Let's{' '}
            <em className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Collaborate
            </em>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg mt-5 max-w-md mx-auto leading-relaxed">
            Whether it's a story to tell, a stage to share, or a vision to bring to life — I'd love to hear from you.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          {/* Email */}
          <motion.a
            href="mailto:sarafina@example.com"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.6 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative flex items-center gap-4 px-7 py-5 rounded-2xl overflow-hidden
                       bg-primary text-primary-foreground shadow-lg shadow-primary/25
                       hover:shadow-xl hover:shadow-primary/35 transition-shadow duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[length:200%] group-hover:bg-right" />
            <div className="relative flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-wider opacity-75">Email</p>
                <p className="font-semibold text-sm">sarafina@example.com</p>
              </div>
              <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 ml-1" />
            </div>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/5491100000000"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.6 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative flex items-center gap-4 px-7 py-5 rounded-2xl overflow-hidden
                       bg-card border border-border hover:border-primary/30
                       hover:shadow-lg hover:shadow-primary/8 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                <p className="font-semibold text-sm">+54 911 0000 0000</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 ml-1" />
            </div>
          </motion.a>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 pt-8 border-t border-border text-xs text-muted-foreground"
        >
          © {new Date().getFullYear()} Sarafina Machocho. All rights reserved.
        </motion.p>
      </div>
    </section>
  );
}