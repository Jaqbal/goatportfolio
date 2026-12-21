import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TextReveal: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {text}
    </motion.h2>
  );
};

export interface ExperienceItem {
  id: string;
  year: string;
  role: string;
  company: string;
  focus: string;
  summary: string;
  details: string;
  achievements: string[];
  tags: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: '1',
    year: '2025 — 2026',
    role: 'Software Engineering Intern',
    company: 'AltSchool Africa',
    focus: 'Frontend Architecture & Cross-Framework Migration',
    summary:
      'Built accessible UI component libraries, migrated React/TypeScript codebases to Vue 3, and shipped full-stack web applications within an Agile/Scrum team.',
    details:
      'Collaborated in sprint-based Agile workflows to engineer reusable, accessible frontend architectures and author clear technical documentation. Led cross-framework migration efforts from React/TypeScript to Vue 3 using the Composition API while deploying production-grade full-stack applications.',
    achievements: [
      'Built and deployed Scissor (Alt-Scissor), a full-stack URL shortener and real-time analytics platform using React, TypeScript, Convex, Clerk Auth, Recharts, and Vercel Edge Functions.',
      'Migrated existing React and TypeScript modules to Vue 3 with the Composition API, implementing lazy loading, Suspense, and Error Boundaries for improved resilience and load performance.',
      'Developed modular, accessible UI component libraries and authored technical documentation to streamline team collaboration and onboarding.'
    ],
    tags: ['React', 'TypeScript', 'Vue 3', 'Tailwind', 'Convex', 'Clerk Auth', 'TanStack Router'],
  },
  {
    id: '2',
    year: '2026',
    role: 'Engineering Graduate',
    company: 'Faculty of Engineering & Technology',
    focus: 'Technical Research & Data Analytics',
    summary:
      'Executing spatial ambient air quality modeling, statistical data processing, and technical engineering documentation.',
    details:
      'Executed empirical research on spatial air quality distribution across traffic corridors. Formulated statistical data pools, automated spatial modeling scripts, and authored technical documentation adhering to strict academic standards.',
    achievements: [
      'Processed multi-variable environmental monitoring datasets into actionable spatial air quality charts.',
      'Developed automated Python scripts for data aggregation, reduction, and comparative statistical reporting.',
      'Authored publication-ready technical documentation and complex data visualization layouts.'
    ],
    tags: ['Data Modeling', 'Spatial Analysis', 'Python', 'Systematic Research', 'Documentation'],
  },
   {
    id: '3',
    year: '2026 — Present',
    role: 'Senior Web Developer',
    company: 'Core Systems & Alignment',
    focus: 'Full-Stack Architecture',
    summary:
      'Architecting high-throughput React/TypeScript client platforms, real-time data pipelines, and specialized model evaluation UI workflows.',
    details:
      'Engineered scalable web architectures  and human feedback data pipelines. Optimized React render performance for real-time model evaluation interfaces, leading to a 40% speed boost in feedback collection workflows.',
    achievements: [
      'Architected end-to-end full-stack Next.js and React dashboard platforms for high-frequency model throughput.',
      'Designed custom evaluation UIs that increased data accuracy for machine learning alignment evaluation tasks.',
      'Optimized global state management and client caching to eliminate UI bottlenecking during complex AI state transitions.'
    ],
    tags: ['React', 'TypeScript', 'Node.js','Next.js', 'Tailwind', 'Convex'],
  },
];

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedExp(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (watermarkRef.current && containerRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: 35,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });
      }

      if (lineRef.current && containerRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 85%',
              end: 'top 50%',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      rowRefs.current
        .filter((el): el is HTMLDivElement => el !== null)
        .forEach((row) => {
          const border = row.querySelector('.row-border');
          if (border) {
            gsap.fromTo(
              border,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 90%',
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          const innerContent = row.querySelector('.row-content');
          if (innerContent) {
            gsap.fromTo(
              innerContent,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 90%',
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });
    }, containerRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="py-36 px-6 md:px-12 max-w-[1400px] mx-auto relative overflow-hidden select-none bg-[#0a0a0a]"
    >
      {/* Background Watermark */}
      <div
        ref={watermarkRef}
        className="absolute -top-10 -right-10 pointer-events-none font-display text-[220px] md:text-[320px] font-bold uppercase text-zinc-900/30 leading-none select-none z-0 tracking-tighter"
      >
        03
      </div>

      {/* Top Divider */}
      <div
        ref={lineRef}
        className="w-full h-px bg-gradient-to-r from-zinc-600 via-zinc-800 to-transparent origin-left mb-20 relative z-10"
      />

      {/* Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 relative z-10">
        <div className="lg:col-span-8">
          <motion.span
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-4"
          >
            03 / History & Milestones
          </motion.span>
          <TextReveal
            text="Career History"
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter font-display uppercase text-zinc-100"
          />
        </div>

        <div className="lg:col-span-4 flex items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-zinc-500 font-mono text-xs uppercase tracking-widest leading-relaxed border-l border-zinc-800 pl-4"
          >
            Click any entry to open complete role breakdown and achievements.
          </motion.p>
        </div>
      </div>

      {/* Timeline List */}
      <div className="w-full flex flex-col relative z-10">
        {EXPERIENCES.map((exp, idx) => {
          const isHovered = hoveredIdx === idx;

          return (
            <div
              key={exp.id}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setSelectedExp(exp)}
              className="group relative py-12 px-4 md:px-8 cursor-pointer transition-colors duration-500"
            >
              <div className="row-border absolute bottom-0 left-0 w-full h-px bg-zinc-900 origin-left pointer-events-none" />

              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    layoutId="hoverBackground"
                    initial={{ opacity: 0, scaleY: 0.95 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0.95 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 bg-gradient-to-r from-zinc-900/90 via-zinc-900/40 to-transparent pointer-events-none rounded-xl -z-10"
                  />
                )}
              </AnimatePresence>

              <motion.div
                className="absolute top-0 left-0 h-px bg-white pointer-events-none"
                initial={{ width: '0%' }}
                animate={{ width: isHovered ? '100%' : '0%' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />

              <div className="row-content grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-3 flex lg:flex-col justify-between lg:justify-start items-center lg:items-start gap-2">
                  <motion.span
                    animate={{ x: isHovered ? 8 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-mono text-xs font-bold text-zinc-600 group-hover:text-zinc-300 transition-colors"
                  >
                    [{exp.id}]
                  </motion.span>
                  <span className="font-mono text-xs tracking-widest text-zinc-500 uppercase">
                    {exp.year}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <div className="flex items-center gap-4 mb-2">
                    <motion.h3
                      animate={{ x: isHovered ? 12 : 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter text-zinc-200 group-hover:text-white transition-colors"
                    >
                      {exp.role}
                    </motion.h3>

                    <motion.span
                      animate={{
                        rotate: isHovered ? 45 : 0,
                        x: isHovered ? 8 : 0,
                        y: isHovered ? -4 : 0,
                        opacity: isHovered ? 1 : 0.3,
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-2xl text-white font-mono inline-block"
                    >
                      →
                    </motion.span>
                  </div>

                  <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-4">
                    {exp.company}
                  </p>

                  <p className="text-sm font-light text-zinc-400 leading-relaxed mb-6 max-w-xl">
                    {exp.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider bg-zinc-900/90 border border-zinc-800/80 text-zinc-400 group-hover:border-zinc-700 group-hover:text-zinc-200 transition-all"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3 lg:text-right flex flex-col items-start lg:items-end gap-3 font-mono text-xs uppercase tracking-wider text-zinc-500">
                  <motion.div
                    animate={{ x: isHovered ? -8 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="inline-block border-l-2 lg:border-l-0 lg:border-r-2 border-zinc-800 group-hover:border-white pl-3 lg:pl-0 lg:pr-3 py-1 transition-colors"
                  >
                    {exp.focus}
                  </motion.div>

                  <span className="text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-full group-hover:text-white group-hover:border-zinc-600 transition-colors">
                    Click for Details ↗
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* POP-UP MODAL SYSTEM */}
      <AnimatePresence>
        {selectedExp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedExp(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Dialog Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl bg-[#0e0e0e] border border-zinc-800 rounded-2xl p-6 md:p-10 shadow-2xl overflow-y-auto max-h-[85vh] z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedExp(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center justify-center font-mono text-sm"
                aria-label="Close modal"
              >
                ✕
              </button>

              {/* Modal Header */}
              <div className="mb-8 border-b border-zinc-800/80 pb-6">
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-2">
                  [{selectedExp.id}] • {selectedExp.year}
                </span>
                <h3 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter text-white mb-2">
                  {selectedExp.role}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  {selectedExp.company} — <span className="text-zinc-500">{selectedExp.focus}</span>
                </p>
              </div>

              {/* Scope Description */}
              <div className="mb-8">
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-3">
                  Scope & Responsibilities
                </h4>
                <p className="text-sm font-light text-zinc-300 leading-relaxed">
                  {selectedExp.details}
                </p>
              </div>

              {/* Key Achievements Bulleted Breakdown */}
              <div className="mb-8">
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-4">
                  Key Achievements & Deliverables
                </h4>
                <ul className="space-y-3">
                  {selectedExp.achievements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm font-light text-zinc-300">
                      <span className="text-xs font-mono text-zinc-500 mt-0.5">0{index + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Tags */}
              <div className="mb-10">
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-3">
                  Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedExp.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-zinc-800/80">
                <a
                  href="#contact"
                  onClick={() => setSelectedExp(null)}
                  className="w-full sm:w-auto px-6 py-3 bg-white text-black font-mono text-xs uppercase tracking-widest font-bold hover:bg-zinc-200 transition-colors text-center rounded-md"
                >
                  Let's Talk About This Role →
                </a>
                <button
                  onClick={() => setSelectedExp(null)}
                  className="w-full sm:w-auto px-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white font-mono text-xs uppercase tracking-widest transition-colors rounded-md"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;