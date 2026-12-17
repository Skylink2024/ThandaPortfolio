"use client";

import { useRef } from "react";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import { ParticleFace } from "@/components/ui/particle-face";
import { ParticleField } from "@/components/ui/particle-field";
import { ParticleHand } from "@/components/ui/particle-hand";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { gsap } from "@/lib/gsap";
import { wa } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Shared page opening — foam field, dotted face, or pointing hand. */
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
  figure?: "none" | "field" | "face" | "hand";
}) {
  const root = useRef<HTMLElement>(null);
  const fieldOpacity = useRef(1);
  const reduced = useReducedMotionPref();
  const lines = title;
  const interactive = figure !== "none";
  const cornerFigure = figure === "face" || figure === "hand";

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

  const faceClass =
    "absolute bottom-[-12%] right-[-8%] z-[2] h-[min(78%,600px)] w-[min(90vw,540px)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_100%)] md:bottom-[-14%] md:right-[-3%] md:h-[min(88%,700px)] md:w-[min(54vw,620px)]";
  const handClass =
    "absolute bottom-[-4%] right-[-4%] z-[2] h-[min(78%,640px)] w-[min(88vw,500px)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_90%,transparent_100%)] md:bottom-[-6%] md:right-0 md:h-[min(88%,720px)] md:w-[min(52vw,600px)]";

  return (
    <section
      ref={root}
      data-theme="dark"
      className={cn(
        "relative overflow-hidden bg-ink px-[var(--pad-x)] text-white",
        interactive
          ? "flex min-h-[min(88svh,820px)] flex-col justify-end pb-[clamp(70px,10vw,120px)] pt-[clamp(130px,22vh,210px)]"
          : "pb-[clamp(70px,10vw,130px)] pt-[clamp(130px,22vh,210px)]",
      )}
    >
      {/* soft foam sheet behind corner figures — same tone as homepage, dimmer so the figure leads */}
      {figure === "field" || cornerFigure ? (
        <ParticleField
          reduced={reduced}
          opacityRef={fieldOpacity}
          className={cn("absolute inset-0", cornerFigure && "opacity-45")}
        />
      ) : null}
      {figure === "face" ? <ParticleFace reduced={reduced} opacityRef={fieldOpacity} className={faceClass} /> : null}
      {figure === "hand" ? <ParticleHand reduced={reduced} opacityRef={fieldOpacity} className={handClass} /> : null}

      <div className={cn("relative z-10 max-w-[640px]", cornerFigure && "md:max-w-[52%]")}>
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
    </section>
  );
}
