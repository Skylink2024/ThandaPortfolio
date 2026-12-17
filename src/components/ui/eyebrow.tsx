import { cn } from "@/lib/utils";

/** Small uppercase label with the red dot, used above every section title. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.22em] opacity-60", className)}>
      <span className="dot-red !size-[5px] opacity-100" aria-hidden />
      {children}
    </p>
  );
}

/** Title with the signature red full stop. */
export function Dotted({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <span className="text-red">.</span>
    </>
  );
}
