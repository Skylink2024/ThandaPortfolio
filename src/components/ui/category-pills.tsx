"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Pill = { id: string; label: string };

/**
 * Horizontally sliding category chips — snap scroll, edge fades, active auto-centers.
 */
export function CategoryPills({
  items,
  activeId,
  onSelect,
  tone = "ink",
  className,
}: {
  items: readonly Pill[];
  activeId: string;
  onSelect: (id: string) => void;
  tone?: "ink" | "paper";
  className?: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [fadeL, setFadeL] = useState(false);
  const [fadeR, setFadeR] = useState(false);

  const syncFades = () => {
    const root = scroller.current;
    if (!root) return;
    const max = root.scrollWidth - root.clientWidth;
    setFadeL(root.scrollLeft > 4);
    setFadeR(max > 4 && root.scrollLeft < max - 4);
  };

  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    syncFades();
    root.addEventListener("scroll", syncFades, { passive: true });
    const ro = new ResizeObserver(syncFades);
    ro.observe(root);
    return () => {
      root.removeEventListener("scroll", syncFades);
      ro.disconnect();
    };
  }, [items]);

  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    const btn = root.querySelector<HTMLElement>(`[data-pill="${activeId}"]`);
    if (!btn) return;
    const left = btn.offsetLeft - (root.clientWidth - btn.offsetWidth) / 2;
    root.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    // fades update via scroll listener
  }, [activeId]);

  const onInk = tone === "ink";

  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-[1] w-7 bg-gradient-to-r to-transparent transition-opacity duration-200 md:w-9",
          onInk ? "from-ink" : "from-paper",
          fadeL ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 z-[1] w-7 bg-gradient-to-l to-transparent transition-opacity duration-200 md:w-9",
          onInk ? "from-ink" : "from-paper",
          fadeR ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={scroller}
        role="tablist"
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain scroll-px-3 px-0.5 py-0.5 no-scrollbar [-webkit-overflow-scrolling:touch]"
      >
        {items.map((item) => {
          const on = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={on}
              data-pill={item.id}
              onClick={() => onSelect(item.id)}
              className={cn(
                "snap-center shrink-0 rounded-full px-4 py-2.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300",
                on
                  ? onInk
                    ? "bg-white text-black shadow-[0_8px_24px_rgba(0,0,0,.35)]"
                    : "bg-black text-white"
                  : onInk
                    ? "bg-white/[0.06] text-white/65 active:bg-white/10"
                    : "bg-black/[0.05] text-black/55 active:bg-black/10",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
