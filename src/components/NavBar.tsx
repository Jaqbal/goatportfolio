import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 bg-[#0a0a0a]/70 backdrop-blur-lg border-b border-white/[0.05]">
      {/* Brand Logo */}
      <a
        href="#"
        className="font-display font-bold text-2xl tracking-tighter uppercase hover:opacity-70 transition-opacity z-50"
      >
        Balogun.
      </a>

      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-10 text-xs font-mono uppercase tracking-widest text-zinc-500">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="hover:text-white transition-colors duration-300"
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* Mobile Animated Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden z-50 flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none cursor-pointer"
        aria-label="Toggle Navigation Menu"
      >
        <motion.span
          animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-6 h-0.5 bg-white block origin-center"
        />
        <motion.span
          animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="w-6 h-0.5 bg-white block"
        />
        <motion.span
          animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-6 h-0.5 bg-white block origin-center"
        />
      </button>

      {/* Fullscreen Mobile Glass Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 min-h-screen bg-[#0a0a0a]/98 backdrop-blur-2xl z-40 flex flex-col justify-between px-8 py-24 md:hidden"
          >
            <div className="flex flex-col space-y-8 mt-12">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-600 block">
                00 / Navigation
              </span>
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.08 }}
                  className="text-4xl font-display font-bold uppercase tracking-tighter text-zinc-200 hover:text-white transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer Context */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="pt-8 border-t border-zinc-900 flex justify-between items-center text-xs font-mono uppercase tracking-wider text-zinc-500"
            >
              <span>Balogun Abdul-quahhar</span>
              <div className="flex gap-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">GH</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LN</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};