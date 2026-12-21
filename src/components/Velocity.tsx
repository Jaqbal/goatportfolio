import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useAnimationFrame,
  useMotionValue
} from 'framer-motion';

interface VelocityTickerProps {
  text: string;
  baseVelocity?: number;
}

export const VelocityTicker: React.FC<VelocityTickerProps> = ({ 
  text, 
  baseVelocity = -2 
}) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  // Wraps value seamlessly between -25% and 0% for infinite looping
  const x = useTransform(baseX, (v) => `${((((v % 25) + 25) % 25) - 25)}%`);
  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="py-10 border-y border-zinc-800/80 bg-zinc-950 overflow-hidden select-none">
      <motion.div 
        className="flex whitespace-nowrap font-mono text-2xl md:text-4xl font-bold uppercase tracking-widest text-zinc-600" 
        style={{ x }}
      >
        <span className="mr-8">{text} • </span>
        <span className="mr-8">{text} • </span>
        <span className="mr-8">{text} • </span>
        <span className="mr-8">{text} • </span>
      </motion.div>
    </div>
  );
};