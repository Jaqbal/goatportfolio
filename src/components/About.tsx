import React from 'react';
import { motion, type Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const textVariants: Variants = {
  hidden: { y: '100%', opacity: 0 },
  visible: { 
    y: '0%', 
    opacity: 1, 
    transition: { 
      duration: 0.8, 
      ease: [0.33, 1, 0.68, 1] as const 
    } 
  },
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-12 max-w-350 mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        <div className="lg:col-span-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 border-b border-zinc-800 pb-4">
            The Approach
          </h2>
        </div>

        <motion.div 
          className="lg:col-span-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Staggered Line Reveals */}
          <div className="overflow-hidden mb-4">
            <motion.p variants={textVariants} className="text-3xl md:text-5xl lg:text-6xl font-display uppercase tracking-tighter leading-[1.1] text-zinc-100">
              I bridge the gap between
            </motion.p>
          </div>
          <div className="overflow-hidden mb-4">
            <motion.p variants={textVariants} className="text-3xl md:text-5xl lg:text-6xl font-display uppercase tracking-tighter leading-[1.1] text-zinc-500">
              rigorous engineering
            </motion.p>
          </div>
          <div className="overflow-hidden mb-12">
            <motion.p variants={textVariants} className="text-3xl md:text-5xl lg:text-6xl font-display uppercase tracking-tighter leading-[1.1] text-zinc-100">
              and seamless design.
            </motion.p>
          </div>

          <motion.div variants={textVariants} className="max-w-2xl text-lg text-zinc-400 font-light leading-relaxed space-y-6">
            <p>
             I'm based in Nigeria, building full-stack web products from database to pixel. Most of my time goes into turning complicated requirements into software that is fast, predictable, and genuinely easy to use. </p>
            <p>
             From structuring clean monorepos with React and Convex to sweating the small UI details, I keep things simple: solid code under the hood, calm design on top. </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};