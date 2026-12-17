"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";

type Ctx = { scrollTo: (target: string) => void; setLocked: (v: boolean) => void };
const SiteContext = createContext<Ctx | null>(null);

export function useSite() {
  const c = useContext(SiteContext);
  if (!c) throw new Error("useSite must be used inside <Providers>");
  return c;
}

/** Lenis smooth scroll driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function Providers({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPref();
  const lenis = useRef<Lenis | null>(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (locked) lenis.current?.stop();
    else lenis.current?.start();
  }, [locked]);

  useEffect(() => {
    // fonts and images change layout; refresh trigger positions once everything is in
    const r = () => ScrollTrigger.refresh();
    window.addEventListener("load", r);
    document.fonts?.ready.then(r);
    return () => window.removeEventListener("load", r);
  }, []);

  const scrollTo = useCallback((target: string) => {
    if (lenis.current) lenis.current.scrollTo(target === "#top" ? 0 : target, { duration: 1.4 });
    else if (target === "#top") window.scrollTo(0, 0);
    else document.querySelector(target)?.scrollIntoView();
  }, []);

  const value = useMemo(() => ({ scrollTo, setLocked }), [scrollTo]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
