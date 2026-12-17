"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer } from "@/hooks/use-media-query";

/**
 * White difference-blend dot that always stays visible.
 * Over [data-cursor="view"] it grows into a black "View" disc.
 * Never hides on links/buttons — that made click targets feel broken.
 */
export function Cursor() {
  const fine = useFinePointer();
  const dot = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"dot" | "view" | "press">("dot");

  useEffect(() => {
    if (!fine || !dot.current || !disc.current) return;
    document.documentElement.classList.add("has-cursor");
    const xd = gsap.quickTo(dot.current, "x", { duration: 0.18, ease: "power3" });
    const yd = gsap.quickTo(dot.current, "y", { duration: 0.18, ease: "power3" });
    const xv = gsap.quickTo(disc.current, "x", { duration: 0.45, ease: "power3" });
    const yv = gsap.quickTo(disc.current, "y", { duration: 0.45, ease: "power3" });

    const readMode = (el: HTMLElement | null): "dot" | "view" | "press" => {
      const tagged = el?.closest<HTMLElement>("[data-cursor]");
      if (tagged?.dataset.cursor === "view") return "view";
      if (el?.closest("a, button, [role='button'], input, textarea, select, label")) return "press";
      return "dot";
    };

    const move = (e: PointerEvent) => {
      xd(e.clientX);
      yd(e.clientY);
      xv(e.clientX);
      yv(e.clientY);
      setMode(readMode(e.target as HTMLElement | null));
    };

    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [fine]);

  if (!fine) return null;

  const showDot = mode !== "view";
  const size = mode === "press" ? 14 : 8;

  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[400] mix-blend-difference" aria-hidden>
        <div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-[width,height,opacity] duration-300"
          style={{ width: showDot ? size : 0, height: showDot ? size : 0, opacity: showDot ? 1 : 0 }}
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
