import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PhysicsCursorProps {
  hoveredProjectImg: string | null;
}

export const PhysicsCursor: React.FC<PhysicsCursorProps> = ({ hoveredProjectImg }) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveX = gsap.quickTo(cursor, 'x', { duration: 0.15, ease: 'power3.out' });
    const moveY = gsap.quickTo(cursor, 'y', { duration: 0.15, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      moveX(e.clientX);
      moveY(e.clientY);

      if (previewRef.current) {
        gsap.to(previewRef.current, {
          x: e.clientX + 20,
          y: e.clientY - 120,
          duration: 0.3,
          ease: 'power3.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Main Physics Dot */}
      <div
        ref={(el: HTMLDivElement | null) => { cursorRef.current = el; }}
        className="fixed top-0 left-0 w-4 h-4 bg-emerald-400 rounded-full pointer-events-none z-100 -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      />

      {/* Floating Project Image Preview Box on Hover */}
      <div
        ref={previewRef}
        className={`fixed top-0 left-0 pointer-events-none z-99 w-64 h-40 rounded-2xl overflow-hidden shadow-2xl border border-white/20 transition-opacity duration-300 ${
          hoveredProjectImg ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {hoveredProjectImg && (
          <img src={hoveredProjectImg} alt="Preview" className="w-full h-full object-cover" />
        )}
      </div>
    </>
  );
};