import { cn } from "@/lib/cn";

/**
 * The cinematic light arc from the reference: a huge ring whose lower edge burns white-hot and
 * bleeds electric blue into the black. `direction="down"` hangs it from above (hero, U shape);
 * `direction="up"` makes it rise from below like an eclipse (contact band).
 * Pure CSS (box-shadows on one composited layer), so it costs nothing per frame.
 */
export function GlowArc({ direction = "down", className, size = "min(150vw, 2300px)", edge = "58%" }: { direction?: "down" | "up"; className?: string; size?: string; edge?: string }) {
  const down = direction === "down";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="arc-breathe absolute left-1/2 rounded-full will-change-transform"
        style={{
          width: size,
          height: size,
          ...(down ? { top: `calc(${edge} - ${size})` } : { top: edge }),
          transform: "translate3d(-50%,0,0)",
          animation: "arc-breathe 9s ease-in-out infinite",
          boxShadow: [
            "0 0 0 1.5px rgba(255,255,255,.95)",
            "0 0 6px 3px rgba(255,255,255,.95)",
            "0 0 30px 12px rgba(235,240,255,.85)",
            "0 0 64px 26px rgba(225,232,255,.55)",
            "0 0 90px 36px rgba(110,125,255,.85)",
            "0 0 200px 90px rgba(59,75,255,.6)",
            "0 0 360px 160px rgba(40,30,200,.35)",
            "inset 0 0 6px 2px rgba(255,255,255,.9)",
            "inset 0 0 50px 16px rgba(130,145,255,.75)",
            "inset 0 0 160px 50px rgba(59,75,255,.4)",
          ].join(","),
        }}
      />
    </div>
  );
}