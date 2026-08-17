import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const ROLES = ['Singer.', 'Actress.', 'Journalist.', 'Dancer.'];

export default function HeroSection({ portraitImage }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);


    useEffect(() => {
      const fullText = ROLES[roleIndex];

      // Base speeds with a slight random variation to feel like human typing
      const baseSpeed = isDeleting ? 40 : 90;
      const jitter = Math.floor(Math.random() * 30); // Random offset (0-30ms)
      const typingSpeed = baseSpeed + jitter;

      // Handle pausing when a word finishes typing
      if (!isDeleting && currentText === fullText) {
        const pauseTimeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1800); // Wait 1.8 seconds at full word before deleting
        return () => clearTimeout(pauseTimeout);
      }

      // Handle switching words when deletion finishes
      if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        return;
      }

      // Handle standard character addition/deletion
      const timer = setTimeout(() => {
        const nextText = isDeleting
          ? fullText.slice(0, currentText.length - 1)
          : fullText.slice(0, currentText.length + 1);

        setCurrentText(nextText);
      }, typingSpeed);

      return () => clearTimeout(timer);
    }, [currentText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden transition-colors duration-500"
    >
      {/* Background layer (Glows only, grid lines removed) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Light mode glow */}
        <div className="absolute inset-0 dark:hidden">
          <div className="absolute -top-28 -left-28 w-[520px] h-[520px] rounded-full bg-[#FF007F]/15 blur-[90px]" />
          <div className="absolute top-20 -right-24 w-[520px] h-[520px] rounded-full bg-[#7C2CFF]/10 blur-[110px]" />
        </div>

        {/* Dark mode glow */}
        <div className="absolute inset-0 hidden dark:block">
          <div className="absolute -top-40 -left-40 w-[720px] h-[720px] rounded-full bg-[#FF007F]/20 blur-[120px]" />
          <div className="absolute top-1/3 -right-40 w-[620px] h-[620px] rounded-full bg-[#7C2CFF]/20 blur-[140px]" />
          <div className="absolute -bottom-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#FF007F]/10 blur-[120px]" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 w-full pt-24 pb-16 md:pt-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 min-h-screen lg:min-h-0 justify-center">
          {/* Left: brand + content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Main Typewriter Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-serif font-bold text-white text-5xl sm:text-6xl md:text-7xl leading-[1.1] tracking-tight"
            >
              I'm Sarafina, <br />
              <span className="font-serif font-bold text-white">a </span>

              {/* Typewriter Text Accent */}
              <span className="italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff3385] to-[#f43f5e]">
                {currentText}
              </span>

              {/* Blinking Pink Cursor */}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
                className="inline-block w-[3px] h-[0.85em] bg-[#ff3385] ml-1 translate-y-[0.1em]"
              />
            </motion.h1>

            {/* Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-[#A9A2C0] text-lg md:text-xl mt-8 leading-relaxed font-normal max-w-md mx-auto lg:mx-0"
            >
              A multidisciplinary storyteller weaving truth through words, motion, sound and screen. Based between New York and Lisbon — moving wherever the story takes me.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3 bg-[#FF007F] text-white rounded-full text-sm font-semibold
                           shadow-[0_14px_40px_rgba(255,0,127,0.35)] hover:bg-[#ff1b88] transition-all duration-300"
              >
                View My Work
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3 rounded-full text-sm font-semibold border border-[#ec09a1]
                           text-white bg-transparent hover:bg-white/5 transition-all duration-300"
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
            <div className="absolute inset-0 rounded-[40%_60%_60%_40%/50%_50%_50%_50%] bg-[#FF007F]/15 blur-2xl scale-110" />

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
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 dark:from-background/50 via-transparent to-transparent" />
            </div>

            <div
              className="absolute -right-3 top-6 bottom-6 w-full border-2 border-[#FF007F]/50"
              style={{ borderRadius: '50% 50% 50% 50% / 45% 45% 55% 55%', transform: 'translateX(8px)' }}
            />

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-6 top-1/4 bg-white/90 dark:bg-card/90 backdrop-blur-sm
                         border border-gray-200 dark:border-border/50 rounded-2xl px-3 py-2 shadow-xl"
            >
              <p className="text-xs text-gray-500 dark:text-muted-foreground">Award-winning</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-foreground">Journalist</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -right-4 bottom-1/4 bg-[#FF007F] text-white
                         rounded-2xl px-3 py-2 shadow-xl shadow-[#FF007F]/25"
            >
              <p className="text-xs opacity-90">200+ Videos</p>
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
                   text-[#A9A2C0] hover:text-[#FF007F] transition-colors"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}