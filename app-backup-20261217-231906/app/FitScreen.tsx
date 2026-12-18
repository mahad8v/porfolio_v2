'use client';
import { useEffect, useRef, type ReactNode } from 'react';

// Shrinks the 1440 x 1050 design so it fits the window without scrolling.
export default function FitScreen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fit = () => {
      const el = ref.current;
      if (!el) return;
      const desktop = window.innerWidth >= 1024;
      const scale = Math.min(
        1,
        window.innerWidth / 1440,
        window.innerHeight / 1050,
      );
      el.style.zoom = desktop ? String(scale) : '1';
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div className="lg:flex lg:h-dvh lg:items-center lg:overflow-hidden">
      <div ref={ref} className="w-full">
        {children}
      </div>
    </div>
  );
}
