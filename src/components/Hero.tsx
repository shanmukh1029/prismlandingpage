import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero({ id }: { id?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section id={id} ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Background Media */}
      <motion.div
        style={{ y, scale, opacity, willChange: 'transform, opacity' }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/hero-bg.jpg"
          alt="Tennis Player"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-12 lg:p-16">
        {/* Top Left Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xs text-sm font-bold tracking-wide text-white"
        >
          <p>
            <strong className="font-extrabold text-[var(--color-coral)]">256mg.studio</strong> is a cultural investment firm dedicated to the art of human storytelling.
            We back the visionaries shaping the next century.
          </p>
        </motion.div>

        {/* Bottom Wordmark */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-display w-full text-center text-[18vw] font-bold leading-none tracking-tighter text-[var(--color-coral)] mix-blend-screen whitespace-nowrap md:text-[12.5vw]"
          >
            256mg.studio
          </motion.h1>
        </div>
      </div>

      {/* Right Side Indicator */}
      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-4 md:flex">
        <div className="h-16 w-[1px] bg-white/20"></div>
        <span className="writing-vertical-rl rotate-180 text-xs font-medium tracking-widest text-white/60">SCROLL</span>
      </div>

      {/* Stepped Parallax Overlay */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 flex h-full items-end">
        {[0, 1, 2, 3, 4].map((i) => {
          const y = useTransform(scrollYProgress, [0, 1], ['100%', `${100 - (i + 1) * 20}%`]);
          return (
            <motion.div
              key={i}
              style={{ y, willChange: 'transform' }}
              className="h-full w-1/5 bg-[var(--color-paper)]"
            />
          );
        })}
      </div>
    </section>
  );
}
