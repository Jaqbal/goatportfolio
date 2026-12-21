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

interface VelocityMarqueeProps {
  text: string;
  baseVelocity?: number;
}

export const VelocityMarquee: React.FC<VelocityMarqueeProps> = ({ 
  text, 
  baseVelocity = -2 
}) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  // Smooth out raw scroll spikes
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });

  // Scale scroll speed to horizontal speed factor
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  // Infinite wrapping between -25% and 0% for 4 identical text blocks
  const x = useTransform(baseX, (v) => `${((((v % 25) + 25) % 25) - 25)}%`);
  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // Reverse movement direction on up-scroll
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="w-full overflow-hidden select-none py-2">
      <motion.div 
        className="flex whitespace-nowrap font-mono text-2xl md:text-4xl font-bold uppercase tracking-widest text-zinc-500" 
        style={{ x }}
      >
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
      </motion.div>
    </div>
  );
};