import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  // ... keeping your PROJECTS array here exactly as it was ...
  {
    num: '1',
    title: 'The Scissor',
    category: 'Full-Stack App',
    tags: ['React', 'Convex'],
    link: 'https://alt-scissor-9jpflpuvu-jaqbals-projects.vercel.app/',
  },
  {
    num: '2',
    title: 'The Corporate',
    category: 'Dynamic SPA',
    tags: ['Typescript', 'Three js'],
    link: 'https://corporate-fmcg-ejfach3gn-jaqbals-projects.vercel.app/',
  },
   {
    num: '3',
    title: 'The Tasker',
    category: 'State Management',
    tags: ['Vue.js', 'Vite'],
    link: 'https://jaqbal-alt-vue-todo.netlify.app/',
  },
  {
    num: '4',
    title: 'The Blogger',
    category: 'Dynamic SPA',
    tags: ['Vue.js', 'Router'],
    link: 'https://jaqbal-alt-vue-router.netlify.app/',
  }
];

export const Projects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Custom Cursor Physics
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // GSAP Scroll Animations
    const ctx = gsap.context(() => {
      gsap.from('.project-row', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        opacity: 0,
        y: 50, // Increased distance for drama
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
      });
      
      // Animate the border lines drawing in
      gsap.from('.project-border', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.5,
        stagger: 0.15,
        ease: 'power3.inOut',
      });
    }, containerRef);

    // Mouse Tracking Event Listener
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 40); // Offset by half the cursor size
      cursorY.set(e.clientY - 40);
    };
    
    window.addEventListener('mousemove', moveCursor);
    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <>
      {/* Custom Global Cursor - Portals above everything */}
      <motion.div
        className="fixed top-0 left-0 z-50 pointer-events-none flex items-center justify-center rounded-full bg-white mix-blend-difference text-black font-mono text-sm font-bold uppercase"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          width: 80,
          height: 80,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: isHovered ? 1 : 0,
          opacity: isHovered ? 1 : 0 
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        View
      </motion.div>

      <div ref={containerRef} className="w-full flex flex-col border-t border-zinc-800 relative">
        {PROJECTS.map((project, idx) => (
          <div key={idx} className="relative">
            <a 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              // Note: Using cursor-none to hide the default browser cursor when hovering
              className="project-row group block py-10 md:py-16 hover:bg-zinc-900/30 transition-colors duration-500 px-4 cursor-none"
            >
              <div className="grid grid-cols-12 gap-6 items-center pointer-events-none">
                
                <div className="col-span-12 md:col-span-1">
                  <span className="text-sm font-mono text-zinc-500 block mb-4 md:mb-0">
                    {project.num}
                  </span>
                </div>

                <div className="col-span-12 md:col-span-6 overflow-hidden">
                  {/* Text moves up slightly on hover */}
                  <h3 className="text-4xl md:text-6xl font-bold uppercase font-display text-zinc-300 group-hover:text-zinc-100 group-hover:-translate-y-2 transition-transform duration-500 tracking-tight">
                    {project.title}
                  </h3>
                </div>

                <div className="col-span-6 md:col-span-3">
                  <span className="text-lg text-zinc-400 font-light">
                    {project.category}
                  </span>
                </div>

                <div className="col-span-6 md:col-span-2 flex justify-between items-center text-right">
                  <div className="flex gap-3 text-xs font-mono uppercase text-zinc-600">
                    {project.tags.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                
              </div>
            </a>
            {/* The animated bottom border */}
            <div className="project-border absolute bottom-0 left-0 w-full h-[1px] bg-zinc-800" />
          </div>
        ))}
      </div>
    </>
  );
};