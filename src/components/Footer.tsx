import { motion } from 'motion/react';

export default function Footer({ id }: { id?: string }) {
  return (
    <footer id={id} className="relative min-h-screen w-full overflow-hidden bg-[var(--color-ink)] px-6 py-24 text-[var(--color-paper)] md:px-12 lg:px-16">
      <div className="grid h-full grid-cols-1 gap-12 md:grid-cols-2">
        <div className="flex flex-col justify-between">
          <nav className="flex flex-col gap-6 text-4xl font-bold tracking-tighter md:text-6xl">
            <a href="#" className="hover:text-[var(--color-coral)] transition-colors">About</a>
            <a href="#" className="hover:text-[var(--color-coral)] transition-colors">Work</a>
            <a href="#" className="hover:text-[var(--color-coral)] transition-colors">Contact</a>
          </nav>

          <div className="mt-24 md:mt-0">
            <p className="max-w-xs text-sm text-[var(--color-paper)]/60">
              &copy; 2025 PRISM Capital.<br />
              All rights reserved.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-start md:items-end">
          <div className="w-full max-w-md">
            <label className="mb-4 block text-sm uppercase tracking-widest text-[var(--color-paper)]/60">Newsletter</label>
            <div className="flex border-b border-[var(--color-paper)]/20 pb-4">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-transparent text-xl outline-none placeholder:text-[var(--color-paper)]/30"
              />
              <button className="text-sm font-medium uppercase tracking-widest hover:text-[var(--color-coral)]">Submit</button>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized Footer Wordmark */}
      <div className="absolute bottom-0 left-0 w-full leading-none mt-20">
        <motion.h1
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.2 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-display translate-y-[15%] flex justify-center text-[15.5vw] font-bold tracking-tighter text-[var(--color-coral)] opacity-20 md:text-[14vw] lg:text-[13vw] pb-[6vw]"
        >
          {"256mg.studio".split("").map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { y: "100%", opacity: 0 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  transition: { type: "spring", damping: 15, stiffness: 100 }
                },
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>
      </div>
    </footer>
  );
}
