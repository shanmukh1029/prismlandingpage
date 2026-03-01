import { motion } from 'motion/react';

export default function LogoStrip() {
  return (
    <section className="bg-[var(--color-paper)] px-6 py-24 text-[var(--color-ink)] md:px-12 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-12 opacity-50 grayscale transition-opacity hover:opacity-100 md:gap-24">
        {/* Placeholder Logos - Using Text for now as SVG paths are long */}
        {['VOGUE', 'MONOCLE', 'WIRED', 'ARCHITECTURAL DIGEST', 'HYPEBEAST'].map((logo, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.1 }}
            className="text-xl font-bold tracking-widest"
          >
            {logo}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
