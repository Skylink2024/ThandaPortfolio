"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useSite } from "@/components/providers";
import { wa } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Bottom-right floaters from the reel: WhatsApp disc (always) + back-to-top disc after the hero. */
export function Floating() {
  const { scrollTo } = useSite();
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => setPast(window.scrollY > window.innerHeight * 0.9);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-[90] flex flex-col items-center gap-2 md:bottom-6 md:right-6 md:gap-2.5">
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => scrollTo("#top")}
        className={cn(
          "pointer-events-auto grid size-9 place-items-center rounded-full bg-[#e9e8e4]/95 text-black shadow-lg backdrop-blur transition-[opacity,transform] duration-500 md:size-10",
          past ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
        data-cursor="hide"
        tabIndex={past ? 0 : -1}
      >
        <ArrowUp className="size-3.5 md:size-4" />
      </button>
      <a
        href={wa()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        className="pointer-events-auto grid size-10 place-items-center rounded-full bg-white text-red shadow-[0_8px_30px_-6px_rgba(0,0,0,.5)] transition-transform duration-500 hover:scale-110 md:size-11"
        data-cursor="hide"
      >
        <WhatsAppIcon className="size-[18px] md:size-[20px]" />
      </a>
    </div>
  );
}
