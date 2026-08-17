import { motion, useInView } from 'framer-motion';

// eslint-disable-next-line no-unused-vars
void motion;
import { useRef } from 'react';

export default function SectionTransition() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <div ref={ref} className="h-16 flex items-center justify-center overflow-hidden">
      <div className="flex gap-1 items-end">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={isInView ? {
              scaleY: [0, 1, 0.2],
              opacity: [0, 1, 0.1],
            } : {}}
            transition={{ delay: i * 0.025, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-0.5 rounded-full origin-bottom"
            style={{
              height: `${Math.sin((i / 23) * Math.PI) * 32 + 8}px`,
              background: i % 2 === 0
                ? 'hsl(328 100% 50% / 0.4)'
                : 'hsl(270 100% 50% / 0.25)',
            }}
          />
        ))}
      </div>
    </div>
  );
}