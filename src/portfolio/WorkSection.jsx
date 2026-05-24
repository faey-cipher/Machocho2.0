import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react';

const workItems = [
  {
    title: 'The Silent March',
    category: 'Documentary',
    description:
      'Investigative documentary exploring grassroots movements in Latin America.',
  },
  {
    title: 'Echoes',
    category: 'Dance',
    description:
      'Solo contemporary piece exploring memory and identity through movement.',
  },
  {
    title: 'Nocturne',
    category: 'Music',
    description:
      'Intimate live session blending Latin jazz with contemporary soul.',
  },
  {
    title: 'Glass Walls',
    category: 'Acting',
    description:
      'Award-winning short film about isolation and connection in the digital age.',
  },
  {
    title: 'Breaking Ground',
    category: 'Journalism',
    description:
      'Feature investigation on women in tech across emerging economies.',
  },
];

export default function WorkSection({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const next = () => setActiveIndex((i) => (i + 1) % workItems.length);
  const prev = () => setActiveIndex((i) => (i - 1 + workItems.length) % workItems.length);

  return (
    <section id="work" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 bottom-0 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[120px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Portfolio</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-3">
            My <em className="text-primary not-italic">Work</em>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md">
            A curated selection of performances, features, and creative projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          {/* Main card */}
          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl overflow-hidden bg-card border border-border shadow-xl"
              >
                {/* Thumbnail */}
                <div
                  className="relative aspect-video cursor-pointer group overflow-hidden"
                  onClick={() => setExpanded(workItems[activeIndex])}
                >
                  <img
                    src={images[activeIndex % images.length]}
                    alt={workItems[activeIndex].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors duration-400" />

                  {/* Play btn */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/90 flex items-center justify-center
                                 shadow-2xl shadow-primary/40 group-hover:bg-primary transition-colors"
                    >
                      <Play className="w-6 h-6 md:w-8 md:h-8 text-white ml-1" fill="currentColor" />
                    </motion.div>
                  </div>

                  {/* Category */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider
                                     bg-background/75 backdrop-blur-sm text-foreground"
                    >
                      {workItems[activeIndex].category}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <h3 className="font-serif text-xl md:text-2xl font-bold">{workItems[activeIndex].title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm">{workItems[activeIndex].description}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              onClick={prev}
              className="absolute left-0 top-[45%] -translate-x-5 md:-translate-x-7 -translate-y-1/2 w-10 h-10 rounded-full bg-background border border-border shadow-lg flex items-center justify-center hover:border-primary/30 hover:text-primary transition-all z-10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={next}
              className="absolute right-0 top-[45%] translate-x-5 md:translate-x-7 -translate-y-1/2 w-10 h-10 rounded-full bg-background border border-border shadow-lg flex items-center justify-center hover:border-primary/30 hover:text-primary transition-all z-10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {workItems.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'w-8 bg-primary'
                    : 'w-1.5 bg-border hover:bg-muted-foreground'
                }`}
              />
            ))}
          </div>

          {/* Film strip thumbnails */}
          <div className="flex gap-3 mt-6 overflow-x-auto justify-center pb-2">
            {workItems.map((item, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveIndex(i)}
                whileHover={{ scale: 1.06 }}
                className={`flex-shrink-0 w-20 h-14 md:w-28 md:h-18 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                  i === activeIndex
                    ? 'border-primary shadow-md shadow-primary/20'
                    : 'border-border opacity-50 hover:opacity-75'
                }`}
              >
                <img src={images[i % images.length]} alt={item.title} className="w-full h-full object-cover" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Fullscreen player */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setExpanded(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                className="w-full h-full rounded-2xl"
                allowFullScreen
                allow="autoplay"
              />
              <button
                onClick={() => setExpanded(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

