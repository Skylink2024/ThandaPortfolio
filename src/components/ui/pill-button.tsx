import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "light" | "dark" | "outline" | "red-dot" | "white";

const styles: Record<Variant, { pill: string; dot: string }> = {
  light: { pill: "bg-[#ecebe7] text-black", dot: "bg-black text-white" },
  dark: { pill: "bg-black text-white", dot: "bg-red text-white" },
  outline: { pill: "border border-white/25 bg-black/40 text-white backdrop-blur", dot: "bg-[#ecebe7] text-black" },
  "red-dot": { pill: "bg-[#ecebe7] text-black", dot: "bg-red text-white" },
  white: { pill: "bg-white text-black", dot: "bg-black text-white" },
};

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
};

/** The reel's pill: label + round arrow badge that spins on hover. */
export function PillButton({ children, variant = "light", size = "md", href, external, onClick, className }: Props) {
  const s = styles[variant];
  const cls = cn(
    "group inline-flex items-center rounded-full font-medium transition-[transform,background-color] duration-500 ease-out-expo hover:scale-[1.03] active:scale-[0.98]",
    size === "md" ? "h-[46px] gap-3 pl-5 pr-[5px] text-[13px]" : "h-[36px] gap-2.5 pl-4 pr-[4px] text-[12px]",
    s.pill,
    className,
  );
  const inner = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      <span className={cn("grid shrink-0 place-items-center rounded-full", size === "md" ? "size-9" : "size-7", s.dot)} aria-hidden>
        <ArrowUpRight className={cn("transition-transform duration-500 ease-out-expo group-hover:rotate-45", size === "md" ? "size-4" : "size-3.5")} strokeWidth={2.2} />
      </span>
    </>
  );
  if (href)
    return (
      <a href={href} className={cls} data-cursor="hide" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={cls} data-cursor="hide">
      {inner}
    </button>
  );
}

/** Small round arrow used at the end of the discipline rows. */
export function ArrowCircle({ className }: { className?: string }) {
  return (
    <span className={cn("grid size-10 place-items-center rounded-full border border-white/15 transition-colors duration-500 group-hover:border-red group-hover:bg-red", className)} aria-hidden>
      <ArrowUpRight className="size-4" strokeWidth={2} />
    </span>
  );
}
