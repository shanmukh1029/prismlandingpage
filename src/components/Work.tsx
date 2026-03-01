import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import React, { useRef, useState } from 'react';

const projects = [
  {
    id: 1,
    title: "Chloe Kim & Roxy",
    description: "Redefining the winter sports narrative with the Olympic gold medalist.",
    image: "https://images.unsplash.com/photo-1565992441121-4367c2967103?q=80&w=2727&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "This Little Light & Flea",
    description: "Turned Flea's passion for music into a five-star podcast, featuring iconic guests including Rick Rubin, Patti Smith, and Cynthia Erivo.",
    image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2940&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Happy Viking",
    description: "Partnering with Venus Williams to create a superfood nutrition brand for the next generation.",
    image: "https://images.unsplash.com/photo-1622606283732-c62584e03358?q=80&w=2832&auto=format&fit=crop"
  }
];

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      onMouseMove={handleMouseMove}
      className="group relative aspect-[3/4] cursor-none overflow-hidden rounded-xl bg-gray-200"
    >
      {/* Image */}
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover transition-all duration-700 ease-out grayscale group-hover:scale-105 group-hover:grayscale-0"
      />

      {/* Cursor Follower Button (Hidden on Mobile) */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="pointer-events-none absolute left-0 top-0 z-20 hidden -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"
      >
        <div className="flex items-center justify-center whitespace-nowrap bg-[var(--color-ink)] px-6 py-3 text-sm font-bold uppercase tracking-widest text-white shadow-2xl">
          View Project
        </div>
      </motion.div>

      {/* Bottom Info Drawer */}
      <div className="absolute bottom-0 left-0 z-10 w-full translate-y-0 bg-[var(--color-coral)] p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:p-8 lg:translate-y-full lg:group-hover:translate-y-0">
        <h3 className="mb-4 text-display text-2xl font-bold leading-tight text-[var(--color-ink)]">
          {project.title}
        </h3>
        <p className="text-base font-medium leading-relaxed text-[var(--color-ink)]/90">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Work({ id }: { id?: string }) {
  return (
    <section id={id} className="bg-[var(--color-paper)] px-6 py-32 text-[var(--color-ink)] md:px-12 lg:px-16">
      <div className="mb-24 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-display text-6xl font-bold uppercase tracking-tighter md:text-8xl"
        >
          Our Work
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-end"
        >
          <p className="max-w-md text-lg leading-relaxed text-[var(--color-ink)]/80">
            We provide strategy, and operational support so they can leverage their reach into new revenue streams.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
