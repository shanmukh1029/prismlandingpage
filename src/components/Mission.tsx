import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface InteractiveWordProps {
  text: string;
  highlight?: boolean;
  tooltipText: string;
  href?: string;
}

function InteractiveWord({ text, highlight = false, tooltipText, href = "#" }: InteractiveWordProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      className="relative inline-block cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={`relative z-10 ${highlight ? 'text-[var(--color-coral)]' : ''}`}>
        {text}
        <span className="absolute -bottom-1 left-0 w-full border-b-[3px] border-dotted border-[var(--color-coral)] opacity-60"></span>
      </span>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 10, x: "-50%" }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 top-full z-50 mt-4 -translate-x-1/2 whitespace-nowrap bg-[var(--color-ink)] px-4 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-xl"
          >
            {tooltipText}
            {/* Little triangle pointer */}
            <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[var(--color-ink)]"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </a>
  );
}

export default function Mission({ id }: { id?: string }) {
  const missionWords = [
    "We’re", "on", "a",
    <InteractiveWord text="mission" tooltipText="ABOUT US" href="#mission" />,
    "to", "make", "well-being", "more", "accessible", "through", "personal",
    <InteractiveWord text="storytelling" highlight={true} tooltipText="READ STORIES" href="#work" />,
    "and", "creative",
    <InteractiveWord text="collaborations." tooltipText="OUR NEWSLETTER" href="#contact" />
  ];

  return (
    <section id={id} className="bg-[var(--color-paper)] px-6 py-40 text-[var(--color-ink)] md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.2 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="text-display flex flex-wrap gap-x-4 gap-y-2 text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl lg:text-8xl"
        >
          {missionWords.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { type: 'spring', damping: 15, stiffness: 100 }
                }
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
