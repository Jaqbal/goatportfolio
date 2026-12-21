import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MagneticProps {
  children: React.ReactElement;
}

export const Magnetic: React.FC<MagneticProps> = ({ children }) => {
  const magnetic = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const xTo = gsap.quickTo(magnetic.current, 'x', { duration: 1, ease: 'elastic.out(1, 0.3)' });
    const yTo = gsap.quickTo(magnetic.current, 'y', { duration: 1, ease: 'elastic.out(1, 0.3)' });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      if (!magnetic.current) return;
      const { height, width, left, top } = magnetic.current.getBoundingClientRect();
      const middleX = clientX - (left + width / 2);
      const middleY = clientY - (top + height / 2);
      
      xTo(middleX * 0.35);
      yTo(middleY * 0.35);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    const currentElement = magnetic.current;
    if (currentElement) {
      currentElement.addEventListener('mousemove', handleMouseMove);
      currentElement.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (currentElement) {
        currentElement.removeEventListener('mousemove', handleMouseMove);
        currentElement.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return React.cloneElement(children as React.ReactElement<Record<string, unknown>>, { ref: magnetic });
};