import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Helper to split text into animated letters
const AnimatedText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const letters = Array.from(text);
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: delay }
    }
  };

  const child = {
    hidden: { y: '110%', skewY: 5 },
    visible: { 
      y: '0%', 
      skewY: 0, 
      transition: { 
        duration: 1, 
        ease: [0.33, 1, 0.68, 1] as const 
      } 
    }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="flex overflow-hidden pb-2">
      {letters.map((letter, index) => (
        <motion.span key={index} variants={child} className="inline-block">
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.div>
  );
};

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yHeading = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const ySubtext = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 max-w-350 mx-auto pt-24 pb-12 overflow-hidden"
    >
      <motion.div style={{ y: yHeading, opacity: opacityHero, scale: scaleHero }} className="mb-16">
        
        <div className="text-[12vw] sm:text-[9vw] lg:text-[8vw] font-bold leading-[0.85] uppercase font-display text-zinc-100 tracking-tighter">
          <AnimatedText text="Engineering" delay={0} />
        </div>

        <div className="ml-[8vw] sm:ml-[12vw] text-[12vw] sm:text-[9vw] lg:text-[8vw] font-bold leading-[0.85] uppercase font-display text-zinc-500 tracking-tighter">
          <AnimatedText text="Software" delay={0.15} />
        </div>

        <div className="text-[12vw] sm:text-[9vw] lg:text-[8vw] font-bold leading-[0.85] uppercase font-display text-zinc-100 tracking-tighter">
          <AnimatedText text="Systems." delay={0.3} />
        </div>

      </motion.div>

      <motion.div 
        style={{ y: ySubtext, opacity: opacityHero }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
        className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end"
      >
        <div className="md:col-span-6 md:col-start-7 flex flex-col items-start">
          <p className="text-lg md:text-xl text-zinc-400 font-light leading-relaxed mb-10 max-w-md">
            I'm <strong className="text-zinc-100 font-normal">I'm Balogun Abdul-quahhar</strong>,just call me Jaqbal I build full-stack web apps that ship fast, scale cleanly, and feel effortless to use.</p>
          
          <div className="flex items-center gap-8 text-sm font-mono uppercase tracking-widest">
            <a href="#works" className="group relative text-zinc-100 overflow-hidden pb-1">
              Selected Works
              <span className="absolute bottom-0 left-0 w-full h-px bg-zinc-100 transform origin-left scale-x-100 group-hover:scale-x-0 transition-transform duration-300"></span>
            </a>
            <a href="#contact" className="group relative text-zinc-500 hover:text-zinc-100 overflow-hidden pb-1 transition-colors duration-300">
              Book a Call
              <span className="absolute bottom-0 left-0 w-full h-px bg-zinc-100 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};