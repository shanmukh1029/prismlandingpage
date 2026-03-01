import { motion } from 'motion/react';

export default function Prism({ id }: { id?: string }) {
  return (
    <section id={id} className="relative w-full bg-[var(--color-paper)]">
      {/* Top Section: Logos & Legacy Portfolio */}
      <div className="relative z-10 px-6 pb-24 pt-32 md:px-12 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-16 lg:flex-row lg:items-end">
          {/* Left Text */}
          <div className="max-w-sm">
            <h3 className="text-display text-3xl font-bold leading-tight tracking-tight text-[var(--color-ink)] md:text-4xl">
              Our legacy portfolio of wellness CPG brands and funds.
            </h3>
          </div>

          {/* Right Logos */}
          <div className="flex flex-wrap items-center gap-12 opacity-80 grayscale transition-opacity hover:opacity-100 md:gap-16">
            {['Amboy St. Ventures', 'SPRINGBANK', 'PROPER GOOD', 'HOP WTR'].map((logo, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className="text-lg font-bold tracking-widest text-[var(--color-ink)]"
              >
                {/* Placeholder for actual SVG logos - using text for now */}
                {logo}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* The Horizon Gradient Transition */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: `linear-gradient(to bottom, 
              var(--color-paper) 0%, 
              #FDE68A 20%, 
              #F97316 40%, 
              #B91C1C 60%, 
              #000000 85%,
              #000000 100%
            )`
          }}
        />
        
        {/* Grain/Noise Overlay for the gradient area */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay" 
             style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} 
        />
      </div>

      {/* Bottom Dark Section */}
      <div className="relative bg-black pb-32 pt-12 text-center text-white">
        <div className="relative z-10 flex flex-col items-center justify-center px-6 md:px-12">
          
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8 text-sm font-bold uppercase tracking-widest text-white/60"
          >
            Our Newsletter
          </motion.span>

          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-display mb-8 text-[22vw] font-bold leading-[0.8] tracking-tighter text-white"
          >
            PRISM
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl font-medium tracking-tight text-white/70 md:text-3xl"
          >
            Getting to the heart of being human.
          </motion.p>

          {/* Article Cards Section */}
          <div className="mt-24 flex w-full max-w-2xl flex-col gap-8 text-left">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col overflow-hidden rounded-sm bg-[var(--color-paper)] p-6 text-[var(--color-ink)] shadow-2xl md:flex-row md:items-center md:gap-8 md:p-8"
            >
              <div className="mb-6 h-48 w-full shrink-0 overflow-hidden rounded bg-gray-200 md:mb-0 md:h-40 md:w-40">
                <img 
                  src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2940&auto=format&fit=crop" 
                  alt="Sketch" 
                  className="h-full w-full object-cover grayscale transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-display mb-2 text-xl font-bold leading-tight md:text-2xl">
                  “The art of silence in a noisy world.”
                </h3>
                <p className="mb-6 text-lg font-medium leading-snug text-[var(--color-ink)]/70">
                  Why we need to stop talking and start listening.
                </p>
                <div className="mt-auto">
                  <div className="mb-2 h-[2px] w-full bg-[var(--color-ink)]"></div>
                  <span className="text-sm font-medium text-[var(--color-ink)]/60">Liana Finck</span>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col overflow-hidden rounded-sm bg-[var(--color-paper)] p-6 text-[var(--color-ink)] shadow-2xl md:flex-row md:items-center md:gap-8 md:p-8"
            >
              <div className="mb-6 h-48 w-full shrink-0 overflow-hidden rounded bg-gray-200 md:mb-0 md:h-40 md:w-40">
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2906&auto=format&fit=crop" 
                  alt="Room" 
                  className="h-full w-full object-cover grayscale transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-display mb-2 text-xl font-bold leading-tight md:text-2xl">
                  “My mom is in assisted living — but I’m the assistant.”
                </h3>
                <p className="mb-6 text-lg font-medium leading-snug text-[var(--color-ink)]/70">
                  Welcome to the caregiving industrial complex.
                </p>
                <div className="mt-auto">
                  <div className="mb-2 h-[2px] w-full bg-[var(--color-ink)]"></div>
                  <span className="text-sm font-medium text-[var(--color-ink)]/60">Maggie Morris</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 rounded bg-[var(--color-paper)] px-10 py-4 text-sm font-bold tracking-widest text-[var(--color-ink)] transition-transform hover:scale-105 active:scale-95"
          >
            LET'S GO
          </motion.button>

        </div>
      </div>

      {/* Bottom Reverse Gradient Transition */}
      <div className="relative h-[60vh] w-full overflow-hidden bg-black">
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: `linear-gradient(to bottom, 
              #000000 0%, 
              #000000 15%,
              #B91C1C 40%, 
              #F97316 60%, 
              #FDE68A 80%, 
              var(--color-paper) 100%
            )`
          }}
        />
        {/* Grain/Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay" 
             style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} 
        />
      </div>

      {/* Right Side Sticky Tab */}
      <div className="absolute right-0 top-1/2 z-50 hidden -translate-y-1/2 md:block">
        <div className="flex h-32 w-10 items-center justify-center overflow-hidden rounded-l-lg border-b border-l border-t border-white/10 bg-black/20 backdrop-blur-md">
           <span className="writing-vertical-rl rotate-180 text-xs font-bold tracking-widest text-white">PRISM</span>
        </div>
      </div>
    </section>
  );
}
