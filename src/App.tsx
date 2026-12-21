import { useEffect, useState, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Hero } from './components/Hero';
import { VelocityMarquee } from './components/VelocityMarquee';
import { Parallax } from './components/Parallax';

gsap.registerPlugin(ScrollTrigger);

// Direct inline safe fallback components for external sections
const LazyFallback = () => <div className="py-24 bg-[#0a0a0a]" />;

// Dynamic Imports with safety fallbacks
const Projects = lazy(() =>
  import('./components/Projects')
    .then((m) => ({ default: m.Projects }))
    .catch(() => ({ default: () => <LazyFallback /> }))
);
const About = lazy(() =>
  import('./components/About')
    .then((m) => ({ default: m.About }))
    .catch(() => ({ default: () => <LazyFallback /> }))
);
const Experience = lazy(() =>
  import('./components/Experience')
    .then((m) => ({ default: m.Experience }))
    .catch(() => ({ default: () => <LazyFallback /> }))
);
const Contact = lazy(() =>
  import('./components/Contact')
    .then((m) => ({ default: m.Contact }))
    .catch(() => ({ default: () => <LazyFallback /> }))
);

export function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    // 2. Synchronize Lenis scroll updates directly into GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // 3. Handle Smooth Anchor Navigation
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.hash && anchor.hash.startsWith('#')) {
        const targetElement = document.querySelector(anchor.hash);
        if (targetElement) {
          e.preventDefault();
          lenis.scrollTo(anchor.hash, { offset: -40, duration: 1.4 });
          setIsMenuOpen(false);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen selection:bg-white selection:text-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/70 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-12 py-6">
          <a
            href="#"
            className="font-display font-bold text-2xl tracking-tighter uppercase hover:opacity-70 transition-opacity"
          >
            JAQBAL.
          </a>

          <div className="hidden md:flex gap-10 text-xs font-mono uppercase tracking-widest text-zinc-500">
            <a href="#works" className="hover:text-white transition-colors duration-300">
              Works
            </a>
            <a href="#about" className="hover:text-white transition-colors duration-300">
              About
            </a>
            <a href="#experience" className="hover:text-white transition-colors duration-300">
              Experience
            </a>
            <a href="#contact" className="hover:text-white transition-colors duration-300">
              Contact
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 flex flex-col justify-center items-center gap-1.5 focus:outline-none z-50"
            aria-label="Toggle Navigation Menu"
          >
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-6 h-0.5 bg-zinc-200 block origin-center rounded-full"
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="w-6 h-0.5 bg-zinc-200 block origin-center rounded-full"
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-6 h-0.5 bg-zinc-200 block origin-center rounded-full"
            />
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden px-6 pb-8 pt-4 flex flex-col gap-5 text-sm font-mono uppercase tracking-widest text-zinc-400 bg-[#0a0a0a]/95 border-b border-white/5 overflow-hidden"
            >
              <a href="#works" className="hover:text-white transition-colors duration-300">
                Works
              </a>
              <a href="#about" className="hover:text-white transition-colors duration-300">
                About
              </a>
              <a href="#experience" className="hover:text-white transition-colors duration-300">
                Experience
              </a>
              <a href="#contact" className="hover:text-white transition-colors duration-300">
                Contact
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content Layout */}
      <main className="pt-24 md:pt-32">
        <Hero />

        <div className="py-12 border-y border-white/5 bg-[#0d0d0d]/50">
          <VelocityMarquee text="End-to-End Web Apps • Fast and Accessible UI • APIs & Databases • Built to Scale • " />
        </div>

        <Suspense fallback={<LazyFallback />}>
          <section id="works" className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
            <Parallax speed={-35} className="mb-20">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-3"
              >
                1 / Selected Works
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 60, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-7xl font-bold tracking-tighter font-display uppercase text-zinc-100"
              >
                Featured Projects
              </motion.h2>
            </Parallax>
            <Projects />
          </section>

          <section id="about" className="relative">
            <Parallax speed={20} className="px-6 md:px-12 max-w-[1400px] mx-auto pointer-events-none z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block">
                2 / Identity
              </span>
            </Parallax>
            <About />
          </section>

          <section id="experience" className="relative">
            <Experience />
          </section>

          <section id="contact">
            <Contact />
          </section>
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono uppercase tracking-widest text-zinc-600 border-t border-white/5">
        <p>© {new Date().getFullYear()} Balogun Abdul-quahhar.</p>
        <div className="flex gap-8">
          <a href="https://github.com/Jaqbal" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/quahhar-balogun-5640a5323?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
            LinkedIn
          </a>
          <a href="https://x.com/J4QBAL" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
            Twitter
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;