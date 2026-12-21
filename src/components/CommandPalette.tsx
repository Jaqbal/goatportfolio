import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CommandPaletteProps {
  onRunTests: () => void;
  onOpenProjects: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ onRunTests, onOpenProjects }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="w-full max-w-xl bg-[#121216] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-white"
          >
            <div className="p-4 border-b border-white/10 flex items-center gap-3">
              <span className="text-emerald-400 font-mono text-sm">&gt;</span>
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search projects (e.g., 'Scissor', 'Test')..."
                className="w-full bg-transparent border-none outline-none text-white placeholder-white/40 font-mono text-sm"
              />
              <span className="text-xs px-2 py-1 bg-white/10 rounded text-white/60 font-mono">ESC</span>
            </div>

            <div className="p-2 space-y-1">
              <button
                onClick={() => { onOpenProjects(); setIsOpen(false); }}
                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/5 flex items-center justify-between text-sm transition-colors group"
              >
                <span className="text-white/80 group-hover:text-white">🚀 View Live Project Cards</span>
                <span className="text-xs font-mono text-white/40">Projects</span>
              </button>
              
              <button
                onClick={() => { onRunTests(); setIsOpen(false); }}
                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/5 flex items-center justify-between text-sm transition-colors group"
              >
                <span className="text-white/80 group-hover:text-white">⚡ Run Integration Test Suite (Vitest)</span>
                <span className="text-xs font-mono text-emerald-400">Mock Action</span>
              </button>

              <a
                href="#resume"
                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/5 flex items-center justify-between text-sm transition-colors group"
              >
                <span className="text-white/80 group-hover:text-white">📄 Download Engineering Resume</span>
                <span className="text-xs font-mono text-white/40">PDF</span>
              </a>
            </div>

            <div className="px-4 py-2 bg-black/40 border-t border-white/5 flex justify-between items-center text-xs text-white/40 font-mono">
              <span>SYSTEM: ONLINE (CONVEX SYNC ACTIVE)</span>
              <span>14ms</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};