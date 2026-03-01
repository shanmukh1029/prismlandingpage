import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Mission', href: '#mission' },
  { label: 'Work', href: '#work' },
  { label: 'Prism', href: '#prism' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hamburger Button */}
      <button 
        onClick={toggleMenu}
        className="fixed right-6 top-6 z-50 flex h-12 w-12 flex-col items-center justify-center gap-1.5 mix-blend-difference md:right-12 md:top-12 cursor-pointer"
        aria-label="Toggle Menu"
      >
        <motion.span 
          animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          className="h-[2px] w-8 bg-white"
        />
        <motion.span 
          animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
          className="h-[2px] w-8 bg-white"
        />
        <motion.span 
          animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          className="h-[2px] w-8 bg-white"
        />
      </button>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B0B0B] text-white"
          >
            <nav className="flex flex-col items-center gap-6 text-center md:gap-8">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(item.href); }}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 50, opacity: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="text-display text-5xl font-bold uppercase tracking-tighter transition-colors hover:text-[var(--color-coral)] md:text-7xl"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
