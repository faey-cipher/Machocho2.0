import { useInView, motion } from 'framer-motion';
import { useRef } from 'react';
import { Pen, Music, Drama, Sparkles } from 'lucide-react';

const disciplines = [
  { icon: Pen, title: 'Journalism', description: 'Investigating stories that matter — from investigative features to cultural commentary.' },
  { icon: Sparkles, title: 'Dance', description: 'Classical and contemporary movement. Body and emotion in constant conversation.' },
  { icon: Music, title: 'Music', description: 'Vocalist trained across genres. Vulnerability meets power on every stage.' },
  { icon: Drama, title: 'Acting', description: 'Stage and screen, method and instinct — authentic emotional connection and craft.' },
];

export default function AboutSection({ portraitImage, journalismImage }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 w-[400px] h-[400px] rounded-full bg-accent/8 blur-[100px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">About Me</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-3 leading-tight">
            One Voice, <em className="text-primary not-italic">Many Stages</em>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center mb-20">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative max-w-sm mx-auto lg:mx-0"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden">
              <img src={portraitImage} alt="Valentina Reyes" className="w-full h-full object-cover" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="absolute -bottom-4 -right-4 w-36 h-28 rounded-2xl overflow-hidden border-4 border-background shadow-2xl"
            >
              <img src={journalismImage} alt="At work" className="w-full h-full object-cover" />
            </motion.div>
            <div className="absolute -top-3 -left-3 w-20 h-20 border-2 border-primary/25 rounded-2xl" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <p className="text-lg text-foreground leading-relaxed mb-5">
              I'm <strong>Sarafina Machocho</strong> — a storyteller who refuses to be defined by a single medium.
              Born in Buenos Aires and trained across three continents, I've spent over a decade weaving
              narratives through writing, movement, melody, and character.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-5">
              My journalism has been featured in leading publications, exploring culture, identity, and the
              human condition. On stage, I transform those same themes into visceral performances.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every art form is simply a different dialect of the same truth. My mission is to find
              the story that needs to be told and deliver it through whichever medium speaks loudest.
            </p>

            <div className="flex gap-8 mt-8 pt-8 border-t border-border">
              {[['12+', 'Years Experience'], ['50+', 'Performances'], ['200+', 'Articles Published']].map(([num, label]) => (
                <div key={label}>
                  <span className="text-3xl font-serif font-bold text-primary">{num}</span>
                  <p className="text-xs text-muted-foreground mt-1">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {disciplines.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="group p-5 rounded-2xl bg-card border border-border
                         hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                <d.icon className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-serif text-base font-semibold mb-1.5">{d.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{d.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}