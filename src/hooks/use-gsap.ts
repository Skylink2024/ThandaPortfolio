"use client";

import { useEffect, useLayoutEffect, type DependencyList, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Runs GSAP code scoped to a ref and reverts everything on unmount (like @gsap/react's useGSAP). */
export function useGsap(scope: RefObject<HTMLElement | null>, fn: (ctx: gsap.Context) => void, deps: DependencyList = []) {
  useIso(() => {
    if (!scope.current) return;
    const ctx = gsap.context((self) => fn(self), scope.current);
    return () => ctx.revert();
  }, deps);
}
