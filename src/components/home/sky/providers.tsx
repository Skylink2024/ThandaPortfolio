'use client';

import Lenis from 'lenis';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

type SiteContextValue = {
  scrollTo: (target: string) => void;
  setLocked: (locked: boolean) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSky() {
  const value = useContext(SiteContext);
  if (!value) throw new Error('useSky must be used inside SkyProviders');
  return value;
}

function SkyProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: { offset: -96, duration: 1.2 },
    });
    lenis.current = instance;
    let frame = requestAnimationFrame(function loop(time: number) {
      instance.raf(time);
      frame = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    if (locked) lenis.current?.stop();
    else lenis.current?.start();
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [locked]);

  const scrollTo = useCallback((target: string) => {
    if (lenis.current) lenis.current.scrollTo(target, { offset: -96, duration: 1.2 });
    else document.querySelector(target)?.scrollIntoView();
  }, []);

  const value = useMemo(() => ({ scrollTo, setLocked }), [scrollTo]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function SkyProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SkyProvider>{children}</SkyProvider>
    </MotionConfig>
  );
}
