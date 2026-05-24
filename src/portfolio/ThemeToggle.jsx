import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const dark = stored ? stored === 'dark' : true;
    // Avoid setting state inside effect body synchronously
    requestAnimationFrame(() => {
      setIsDark(dark);
      document.documentElement.classList.toggle('dark', dark);
    });
  }, []);

  const toggle = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setIsDark(prev => {
        const next = !prev;
        document.documentElement.classList.toggle('dark', next);
        localStorage.setItem('theme', next ? 'dark' : 'light');
        return next;
      });
      setTimeout(() => setAnimating(false), 500);
    }, 150);
  };

  return (
    <>
      <AnimatePresence>
        {animating && (
          <motion.div
            className="fixed inset-0 z-[9999] bg-black pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      <button
        onClick={toggle}
        className="relative w-9 h-9 rounded-full flex items-center justify-center
                   bg-white/10 hover:bg-white/20 dark:bg-white/5 dark:hover:bg-white/10
                   border border-white/20 dark:border-white/10
                   backdrop-blur-sm transition-colors duration-300"
        aria-label="Toggle theme"
      >
        <AnimatePresence mode="wait">
          {isDark ? (
            <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.25 }}>
              <Sun className="w-4 h-4 text-yellow-300" />
            </motion.div>
          ) : (
            <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.25 }}>
              <Moon className="w-4 h-4 text-primary" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </>
  );
}