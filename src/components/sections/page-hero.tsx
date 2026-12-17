"use client";

import { useRef } from "react";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import { DotFigure } from "@/components/ui/dot-figure";
import { ParticleField } from "@/components/ui/particle-field";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { gsap } from "@/lib/gsap";
import { wa } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Shared black page opening for Services / Plans / About — optional dot-field interaction. */
export function PageHeroBand({
  eyebrow,
  title,
  sub,
  primary,
  secondary,
  figure = "none",
}: {
  eyebrow: string;
  title: readonly string[];
  sub: string;
  primary?: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href?: string; external?: boolean; onClick?: () => void };
  /** Interactive foam behind / beside the copy. */
  figure?: "none" | "hand" | "face" | "field";
}) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  const lines = title;
  const interactive = figure !== "none";

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-ph-line]", {
        yPercent: 110,
        duration: 1.35,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.2,
      });
      gsap.from("[data-ph-fade]", { opacity: 0, y: 18, duration: 1.1, ease: "power3.out", stagger: 0.06, delay: 0.45 });
    },
    [reduced],
  );

  return (
    <section
      ref={root}
      data-theme="dark"
      className={cn(
        "relative overflow-hidden bg-ink px-[var(--pad-x)] text-white",
        interactive ? "min-h-[min(78svh,720px)] pb-[clamp(70px,10vw,120px)] pt-[clamp(130px,20vh,190px)]" : "pb-[clamp(70px,10vw,130px)] pt-[clamp(130px,22vh,210px)]",
      )}
    >
      {figure === "field" ? <ParticleField className="pointer-events-none absolute inset-0 opacity-75" /> : null}
      {figure === "hand" || figure === "face" ? (
        <DotFigure
          shape={figure}
          trackWindow
          className="pointer-events-none absolute inset-y-[8%] right-[-4%] hidden w-[min(56vw,620px)] md:block lg:right-[0%]"
        />
      ) : null}

      <div className="relative z-[1] max-w-[640px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(42px,7vw,96px)] font-[460] leading-[0.98] tracking-[-0.05em]">
          {lines.map((line, i) => (
            <span key={line} className="line-mask">
              <span data-ph-line>
                {i === lines.length - 1 ? <Dotted>{line.replace(/\.$/, "")}</Dotted> : line}
              </span>
            </span>
          ))}
        </h1>
        <p data-ph-fade className="mt-6 max-w-[42ch] text-[15px] leading-[1.55] text-white/70">
          {sub}
        </p>
        <div data-ph-fade className="mt-8 flex flex-wrap gap-3">
          {primary ? (
            <PillButton href={primary.href} external={primary.external} variant="red-dot">
              {primary.label}
            </PillButton>
          ) : (
            <PillButton href={wa()} external variant="red-dot">
              Book a consultation
            </PillButton>
          )}
          {secondary ? (
            <PillButton href={secondary.href} external={secondary.external} onClick={secondary.onClick} variant="outline">
              {secondary.label}
            </PillButton>
          ) : null}
        </div>
      </div>

      {/* Mobile figure under copy */}
      {(figure === "hand" || figure === "face") && (
        <DotFigure shape={figure} className="relative z-[1] mt-10 h-[240px] w-full md:hidden" />
      )}
    </section>
  );
}
