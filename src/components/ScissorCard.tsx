import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ScissorCard: React.FC = () => {
  const [url, setUrl] = useState('');
  const [shortened, setShortened] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');

  const handleShorten = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    const randomCode = Math.random().toString(36).substring(2, 7);
    setShortened(`scr.ly/${randomCode}`);
    setIsCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`https://${shortened}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <motion.div 
      layout
      className="bg-[#121216] border border-white/10 rounded-2xl p-6 shadow-xl text-white flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="font-bold text-lg tracking-tight">Scissor URL Shortener</h3>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-1 flex text-xs font-mono">
            <button
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1 rounded-md transition-all ${viewMode === 'preview' ? 'bg-white/10 text-white' : 'text-white/40'}`}
            >
              UI Sandbox
            </button>
            <button
              onClick={() => setViewMode('code')}
              className={`px-3 py-1 rounded-md transition-all ${viewMode === 'code' ? 'bg-white/10 text-white' : 'text-white/40'}`}
            >
              Code Architecture
            </button>
          </div>
        </div>

        <p className="text-white/60 text-sm mb-6">
          Full-stack URL shortener featuring custom analytics tracking, built with React, TypeScript, and Convex real-time DB.
        </p>

        <AnimatePresence mode="wait">
          {viewMode === 'preview' ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <form onSubmit={handleShorten} className="space-y-3">
                <div className="relative">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste a long URL (e.g., https://my-startup.com)..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-emerald-500/50 transition-all font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-black font-medium py-2.5 rounded-xl text-sm hover:bg-emerald-400 transition-colors shadow-lg cursor-pointer"
                >
                  Generate Live Short Link ⚡
                </button>
              </form>

              {shortened && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between font-mono text-sm"
                >
                  <span className="text-emerald-400">{shortened}</span>
                  <button
                    onClick={copyToClipboard}
                    className="px-3 py-1 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 transition-all cursor-pointer"
                  >
                    {isCopied ? 'Copied!' : 'Copy Link'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="code"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-black/60 border border-white/10 rounded-xl p-4 font-mono text-xs text-emerald-400/90 overflow-x-auto"
            >
              <pre>{`// Convex Real-Time Mutation Handler
export const shortenUrl = mutation({
  args: { originalUrl: v.string() },
  handler: async (ctx, args) => {
    const code = generateNanoId();
    await ctx.db.insert("urls", {
      originalUrl: args.originalUrl,
      shortCode: code,
      clicks: 0,
    });
    return code;
  },
});`}</pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40">
        <span>STACK: React / Convex / Tailwind</span>
        <span className="text-emerald-400">● LIVE DEMO ACTIVE</span>
      </div>
    </motion.div>
  );
};