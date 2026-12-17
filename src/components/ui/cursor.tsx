"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer } from "@/hooks/use-media-query";

/**
 * Small white dot that follows the pointer (difference blend, so it reads on black, white and red).
 * Over [data-cursor="view"] it grows into a black "View" disc, over [data-cursor="hide"] it shrinks away.
 */
export function Cursor() {
  const fine = useFinePointer();
  const dot = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"dot" | "view" | "hide">("dot");

  useEffect(() => {
    if (!fine || !dot.current || !disc.current) return;
    document.documentElement.classList.add("has-cursor");
    const xd = gsap.quickTo(dot.current, "x", { duration: 0.18, ease: "power3" });
    const yd = gsap.quickTo(dot.current, "y", { duration: 0.18, ease: "power3" });
    const xv = gsap.quickTo(disc.current, "x", { duration: 0.45, ease: "power3" });
    const yv = gsap.quickTo(disc.current, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      xd(e.clientX);
      yd(e.clientY);
      xv(e.clientX);
      yv(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setMode((t?.dataset.cursor as "view" | "hide" | undefined) ?? "dot");
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [fine]);

  if (!fine) return null;
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[400] mix-blend-difference" aria-hidden>
        <div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-[width,height,opacity] duration-300"
          style={{ width: mode === "dot" ? 8 : 0, height: mode === "dot" ? 8 : 0, opacity: mode === "dot" ? 1 : 0 }}
        />
      </div>
      <div ref={disc} className="pointer-events-none fixed left-0 top-0 z-[400]" aria-hidden>
        <div
          className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black text-[10px] font-medium uppercase tracking-[0.12em] text-white transition-[width,height,opacity] duration-500 ease-out-expo"
          style={{ width: mode === "view" ? 72 : 0, height: mode === "view" ? 72 : 0, opacity: mode === "view" ? 1 : 0 }}
        >
          {mode === "view" ? "View" : null}
        </div>
      </div>
    </>
  );
}
