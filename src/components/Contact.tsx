import React from 'react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto border-t border-white/[0.05]">
      
      {/* Massive Call to Action */}
      <div className="mb-24 overflow-hidden">
        <motion.h2 
          initial={{ y: '100%' }}
          whileInView={{ y: '0%' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
          className="text-[12vw] sm:text-[10vw] font-extrabold uppercase font-display tracking-tighter leading-none text-zinc-100"
        >
          Let's Talk.
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        
        <div>
          <p className="text-xl text-zinc-400 font-light mb-8 max-w-sm">
            Have a project in mind, an opportunity, or just want to connect? Let's build something exceptional together.
          </p>
          <a href="mailto:contact@balogun.dev" className="text-2xl font-display uppercase tracking-tight text-white hover:text-zinc-500 transition-colors duration-300">
            contact@jaqbal
          </a>
        </div>

        {/* High-End Minimalist Form */}
        <form className="flex flex-col gap-12" onSubmit={(e) => e.preventDefault()}>
          
          <div className="relative group">
            <input 
              type="text" 
              placeholder="YOUR NAME"
              className="w-full bg-transparent border-b border-zinc-800 py-4 text-zinc-200 placeholder-zinc-700 font-mono text-sm uppercase tracking-widest focus:outline-none focus:border-white transition-colors duration-300"
            />
          </div>

          <div className="relative group">
            <input 
              type="email" 
              placeholder="YOUR EMAIL"
              className="w-full bg-transparent border-b border-zinc-800 py-4 text-zinc-200 placeholder-zinc-700 font-mono text-sm uppercase tracking-widest focus:outline-none focus:border-white transition-colors duration-300"
            />
          </div>

          <div className="relative group">
            <textarea 
              placeholder="PROJECT DETAILS OR MESSAGE"
              rows={4}
              className="w-full bg-transparent border-b border-zinc-800 py-4 text-zinc-200 placeholder-zinc-700 font-mono text-sm uppercase tracking-widest focus:outline-none focus:border-white transition-colors duration-300 resize-none"
            />
          </div>

          <button className="self-start group relative overflow-hidden pb-1 text-sm font-mono uppercase tracking-widest text-zinc-100 mt-4">
            <span className="relative z-10 group-hover:text-zinc-400 transition-colors duration-300">Send Message ↗</span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transform origin-left scale-x-100 group-hover:scale-x-0 transition-transform duration-500 ease-out"></span>
          </button>

        </form>
      </div>
    </section>
  );
};