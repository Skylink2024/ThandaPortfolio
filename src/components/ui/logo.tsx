import { SITE } from "@/lib/content";
import { cn } from "@/lib/utils";

/** "brikeWEB" wordmark, styled after the reel's "fraxBIT". */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("font-logo text-[19px] font-bold leading-none tracking-[-0.02em]", className)} aria-label={SITE.name}>
      <span aria-hidden>{SITE.logo.a}</span>
      <span aria-hidden className="tracking-[0.02em]">{SITE.logo.b}</span>
    </span>
  );
}
