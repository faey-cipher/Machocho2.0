import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// eslint-disable-next-line no-unused-vars
void motion;
import { Pen, Music, Drama, Sparkles } from 'lucide-react';

// Custom Instagram SVG Icon
const InstagramIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

// Custom TikTok SVG Icon
const TikTokIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-2.22V8.2a6.34 6.34 0 0 0-1 .08 6.34 6.34 0 1 0 7.34 6.25V8.58a8.27 8.27 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.01z" />
  </svg>
);

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/_.sarafinah/',
    icon: InstagramIcon,
    hoverGlow: 'hover:border-[#E1306C] hover:text-[#E1306C] hover:shadow-[0_0_20px_rgba(225,48,108,0.35)]',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@_.sarafina',
    icon: TikTokIcon,
    hoverGlow: 'hover:border-[#00F2FE] hover:text-[#00F2FE] hover:shadow-[0_0_20px_rgba(0,242,254,0.35)]',
  },
];

const disciplines = [
  { icon: Pen, title: 'Endorsements', description: 'Connecting values with audiences-strategic brand ambassadorship and creative collaborations.' },
  { icon: Sparkles, title: 'Dance', description: 'Classical and contemporary movement. Body and emotion in constant conversation.' },
  { icon: Music, title: 'Music', description: 'Vocalist trained across genres. Vulnerability meets power on every stage.' },
  { icon: Drama, title: 'Acting', description: 'Stage and screen, method and instinct — authentic emotional connection and craft.' },
];

export default function AboutSection({ portraitImage, journalismImage }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 md:py-36 relative overflow-hidden bg-transparent">
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FF007F]/25 blur-[130px]" />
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
              <img src={portraitImage} alt="Sarafina Machocho" className="w-full h-full object-cover" />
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
              I'm <strong>Sarafina Machocho</strong> — a storyteller and creative building a brand grounded in authenticity,
              purpose, and meaningful expression. Refusing to be defined by a single medium,
              I use media as a tool to connect genuinely and drive positive influence.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-5">
              For me, being in the public eye means standing for something beyond myself.
              Whether through performance, communication, or brand partnerships,
              I aim to create work that resonates deeply and inspires real connection.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every art form is simply a different dialect of the same truth.
              My mission is to remain visible for the right reasons,
              using my platform to tell stories that matter and create a lasting impact.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-border">
              {socialLinks.map(({ name, href, icon: Icon, hoverGlow }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`flex items-center justify-center w-12 h-12 rounded-full
                             border border-border bg-background/50 text-muted-foreground
                             transition-all duration-300 hover:-translate-y-1 ${hoverGlow}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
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