import { motion } from 'framer-motion';
// eslint-disable-next-line react-hooks/exhaustive-deps

import { useEffect, useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

const ROLES = ['Journalist', 'Dancer', 'Singer', 'Actress'];

function TypewriterText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  const current = ROLES[roleIndex];
  const displayed = current.slice(0, charIndex);

  useEffect(() => {
    let timeout;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex(i => i + 1), 80);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(i => i - 1), 45);
    } else if (deleting && charIndex === 0) {
      // Defer state updates until next paint to avoid cascading re-renders
      requestAnimationFrame(() => {
        setDeleting(false);
        setRoleIndex(i => (i + 1) % ROLES.length);
      });
    }



    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  return (
    <span className="text-primary">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function HeroSection({ portraitImage }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Lovable-style gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[100px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute -bottom-20 left-1/3 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[80px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                              linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 w-full pt-24 pb-16 md:pt-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 min-h-screen lg:min-h-0 justify-center">

          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Available pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8
                         bg-primary/10 border border-primary/20 text-primary"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <Sparkles className="w-3.5 h-3.5" />
              Available for work
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-bold leading-[1] tracking-tight"
              style={{ fontSize: 'clamp(3rem, 9vw, 7rem)' }}
            >
              Sarafina
              <br />
              Machocho
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-4 font-serif italic text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-medium h-12 flex items-center justify-center lg:justify-start"
            >
              <TypewriterText />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-6 text-muted-foreground text-base md:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed"
            >
              Telling stories through every medium — from the written word to the stage, from rhythm to the silver screen.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <a
                href="#work"
                onClick={(e) => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group px-7 py-3 bg-primary text-primary-foreground rounded-full text-sm font-semibold
                           hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25
                           hover:shadow-xl hover:shadow-primary/35 hover:-translate-y-0.5"
              >
                View My Work
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="px-7 py-3 rounded-full text-sm font-semibold border border-border
                           hover:border-primary/40 hover:text-primary transition-all duration-300
                           hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* Right: Portrait with oval frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-shrink-0"
          >
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-[40%_60%_60%_40%/50%_50%_50%_50%] bg-primary/20 blur-2xl scale-110" />
            
            {/* Oval image frame */}
            <div
              className="relative w-[280px] h-[370px] sm:w-[320px] sm:h-[420px] md:w-[380px] md:h-[500px]
                         overflow-hidden"
              style={{ borderRadius: '50% 50% 50% 50% / 45% 45% 55% 55%' }}
            >
              <img
                src={portraitImage}
                alt="Sarafina Machocho"
                className="w-full h-full object-cover"
              />
              {/* Inner gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
            </div>

            {/* Pink border ring on right side */}
            <div
              className="absolute -right-3 top-6 bottom-6 w-full border-2 border-primary/50"
              style={{ borderRadius: '50% 50% 50% 50% / 45% 45% 55% 55%', transform: 'translateX(8px)' }}
            />

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-6 top-1/4 bg-background/80 dark:bg-card/90 backdrop-blur-sm
                         border border-border/50 rounded-2xl px-3 py-2 shadow-xl"
            >
              <p className="text-xs text-muted-foreground">Award-winning</p>
              <p className="text-sm font-semibold text-foreground">Journalist</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -right-4 bottom-1/4 bg-primary text-primary-foreground
                         rounded-2xl px-3 py-2 shadow-xl shadow-primary/25"
            >
              <p className="text-xs opacity-80">200+ Articles</p>
              <p className="text-sm font-bold">Published</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2 }, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1
                   text-muted-foreground hover:text-primary transition-colors"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}