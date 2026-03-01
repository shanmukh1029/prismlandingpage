import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import React, { useRef } from 'react';

interface TextRevealWordProps {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: number[];
}

const TextRevealWord: React.FC<TextRevealWordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  // Optional: add a tiny scale or blur effect as it reveals
  const filter = useTransform(progress, range, ['blur(4px)', 'blur(0px)']);

  return (
    <motion.span style={{ opacity, filter, willChange: 'opacity, filter' }} className="mr-[0.2em] inline-block transition-opacity duration-75">
      {children}
    </motion.span>
  );
};

export default function Testimonial() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "center 50%"] // Start revealing when top of section hits 85% of viewport, finish when center of section hits 50% of viewport
  });

  const text = "PRISM doesn't just fund projects; they curate culture. Their approach is as rigorous as it is visionary.";
  const words = text.split(" ");

  return (
    <section ref={containerRef} className="bg-[var(--color-paper)] px-6 py-40 text-[var(--color-ink)] md:px-12 lg:px-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <blockquote className="text-display flex flex-wrap justify-center text-3xl font-medium leading-snug tracking-tight md:text-5xl lg:text-6xl">
          <motion.span
            style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [0.15, 1]) }}
            className="mr-[0.1em]"
          >
            &ldquo;
          </motion.span>

          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            return (
              <TextRevealWord key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </TextRevealWord>
            );
          })}

          <motion.span
            style={{ opacity: useTransform(scrollYProgress, [0.9, 1], [0.15, 1]) }}
            className=""
          >
            &rdquo;
          </motion.span>
        </blockquote>
        <motion.cite
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 text-sm font-medium uppercase tracking-widest text-[var(--color-ink)]/60 not-italic"
        >
          — Elena V., Architect
        </motion.cite>
      </div>
    </section>
  );
}
