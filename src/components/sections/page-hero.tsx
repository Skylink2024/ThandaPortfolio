"use client";

import { useRef } from "react";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import { BlankHead } from "@/components/ui/blank-head";
import { HalftoneBust } from "@/components/ui/halftone-bust";
import { ParticleField } from "@/components/ui/particle-field";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { gsap } from "@/lib/gsap";
import { wa } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Shared page opening — foam field or blank featureless head. */
export function PageHeroBand({
  eyebrow,
  title,
  sub,
  primary,
  secondary,
  figure = "none",
  bustColour,
}: {
  eyebrow: string;
  title: readonly string[];
  sub: string;
  primary?: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href?: string; external?: boolean; onClick?: () => void };
  /** face = blank head; bust = 3D spinning point-cloud */
  figure?: "none" | "field" | "face" | "bust";
  /** Point colour for `bust` (default soft white). */
  bustColour?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const fieldOpacity = useRef(1);
  const reduced = useReducedMotionPref();
  const lines = title;
  const interactive = figure !== "none";
  const cornerFigure = figure === "face" || figure === "bust";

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
      if (interactive) {
        const o = { v: 1 };
        gsap.to(o, {
          v: 0.18,
          ease: "none",
          onUpdate: () => {
            fieldOpacity.current = o.v;
          },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      }
    },
    [reduced, interactive],
  );

  const headShell =
    "pointer-events-none absolute bottom-0 right-[-6%] top-[12%] z-[2] w-[min(88vw,580px)] md:right-[-2%] md:w-[min(48vw,620px)]";
  /* Huge lower-right bust — hangs past the hero so the next section covers below-chest.
     Lives on the OUTER wrapper (not the overflow-clipped section) so it can't create a nested scroll on iOS. */
  const bustShell =
    "pointer-events-none absolute bottom-[-38%] right-[-14%] top-[18%] z-[1] w-[min(115vw,940px)] md:bottom-[-44%] md:right-[-6%] md:top-[14%] md:w-[min(68vw,1040px)]";

  return (
    /* Bust sits outside the overflow-clipped section so it can hang under the
       next block without creating a nested scroll container. clip-path (not
       overflow-x) trims the sides while still allowing the chest to hang below. */
    <div
      className={cn(
        "relative",
        figure === "bust" && "[clip-path:inset(0_0_-45%_0)]",
      )}
    >
      {figure === "bust" ? (
        <div className={bustShell}>
          <HalftoneBust colour={bustColour} />
        </div>
      ) : null}

      <section
        ref={root}
        data-theme="dark"
        className={cn(
          "relative overflow-clip bg-ink px-[var(--pad-x)] text-white",
          interactive
            ? "flex min-h-[min(72svh,680px)] flex-col justify-end pb-[clamp(56px,8vw,120px)] pt-[clamp(108px,18vh,210px)] md:min-h-[min(88svh,820px)] md:pb-[clamp(70px,10vw,120px)] md:pt-[clamp(130px,22vh,210px)]"
            : "pb-[clamp(70px,10vw,130px)] pt-[clamp(130px,22vh,210px)]",
        )}
      >
        {figure === "field" ? (
          <ParticleField reduced={reduced} opacityRef={fieldOpacity} className="absolute inset-0" />
        ) : null}
        {figure === "face" ? (
          <div className={headShell}>
            <BlankHead />
          </div>
        ) : null}

        <div
          className={cn(
            "relative z-10 max-w-[640px]",
            cornerFigure && "md:max-w-[48%]",
            figure === "bust" && "md:max-w-[42%]",
          )}
        >
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-[14ch] text-[clamp(36px,9vw,96px)] font-[460] leading-[0.98] tracking-[-0.05em] [text-shadow:0_1px_18px_rgba(5,5,5,.55)] md:mt-5 md:max-w-[16ch] md:[text-shadow:none]">
            {lines.map((line, i) => (
              <span key={line} className="line-mask">
                <span data-ph-line>
                  {i === lines.length - 1 ? <Dotted>{line.replace(/\.$/, "")}</Dotted> : line}
                </span>
              </span>
            ))}
          </h1>
          <p data-ph-fade className="mt-5 max-w-[36ch] text-[14px] leading-[1.55] text-white/75 [text-shadow:0_1px_14px_rgba(5,5,5,.7)] md:mt-6 md:max-w-[42ch] md:text-[15px] md:text-white/70 md:[text-shadow:none]">
            {sub}
          </p>
          <div data-ph-fade className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
            {primary ? (
              <PillButton href={primary.href} external={primary.external} variant="red-dot" className="w-full justify-center sm:w-auto">
                {primary.label}
              </PillButton>
            ) : (
              <PillButton href={wa()} external variant="red-dot" className="w-full justify-center sm:w-auto">
                Book a consultation
              </PillButton>
            )}
            {secondary ? (
              <PillButton href={secondary.href} external={secondary.external} onClick={secondary.onClick} variant="outline" className="w-full justify-center sm:w-auto">
                {secondary.label}
              </PillButton>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
