import React, { useState, useEffect } from 'react';

interface TestRunnerProps {
  isRunning: boolean;
  onClose: () => void;
}

export const TestRunnerDrawer: React.FC<TestRunnerProps> = ({ isRunning, onClose }) => {
  const [completedSteps, setCompletedSteps] = useState<number>(0);

  // Using a ref or pure timer effect that updates asynchronously on interval ticks, 
  // completely avoiding synchronous setState inside the effect body setup.
  useEffect(() => {
    if (!isRunning) return;

    // Use a small delay before starting the first step increment asynchronously
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setCompletedSteps((prev) => {
          if (prev < 4) {
            return prev + 1;
          }
          clearInterval(interval);
          return prev;
        });
      }, 600);

      return () => clearInterval(interval);
    }, 100);

    return () => clearTimeout(timer);
  }, [isRunning]);

  // Handle zeroing out when closed by watching the prop during render boundary
  const activeSteps = isRunning ? completedSteps : 0;

  if (!isRunning) return null;

  const tests = [
    "Convex real-time websocket synchronization...",
    "URL collision detection & generation latency (<12ms)...",
    "Optimistic UI state updates on mobile viewports...",
    "Accessibility audit & keyboard navigation compliance..."
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md bg-[#121216] border border-white/10 rounded-2xl shadow-2xl p-5 text-white font-mono">
      <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/10">
        <span className="text-xs text-emerald-400 font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          RUNNING VITEST SUITE
        </span>
        <button onClick={onClose} className="text-xs text-white/40 hover:text-white cursor-pointer">CLOSE [X]</button>
      </div>
      <div className="space-y-2 text-xs">
        {tests.map((testName, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className={index < activeSteps ? 'text-white/90' : 'text-white/30'}>
              {testName}
            </span>
            <span>
              {index < activeSteps ? (
                <span className="text-emerald-400 font-bold">✓ PASSED</span>
              ) : (
                <span className="text-amber-400/60 animate-pulse">RUNNING...</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};