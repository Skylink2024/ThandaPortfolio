"use client";

import { useRef } from "react";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import ParticleForm from "@/components/ui/particle-form";
import { ParticleFace } from "@/components/ui/particle-face";
import { ParticleField } from "@/components/ui/particle-field";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { gsap } from "@/lib/gsap";
import { wa } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Shared page opening — foam field, ParticleForm face, or previous Halftone marble face. */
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
  /** face = ParticleForm; marble = previous Services Halftone bust */
  figure?: "none" | "field" | "face" | "marble";
}) {
  const root = useRef<HTMLElement>(null);
  const fieldOpacity = useRef(1);
  const reduced = useReducedMotionPref();
  const lines = title;
  const interactive = figure !== "none";
  const cornerFigure = figure === "face" || figure === "marble";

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

  const formShell =
    "pointer-events-none absolute inset-y-0 right-[-8%] z-[2] w-[min(96vw,720px)] md:right-[-2%] md:w-[min(58vw,780px)]";
  // previous Services passport crop — head + upper chest
  const marbleClass =
    "pointer-events-none absolute bottom-[-8%] right-[-12%] z-[2] h-[min(88%,720px)] w-[min(98vw,720px)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_78%,transparent_100%)] md:bottom-[-10%] md:right-[-6%] md:h-[min(94%,820px)] md:w-[min(62vw,780px)]";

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
      {figure === "field" ? (
        <ParticleField reduced={reduced} opacityRef={fieldOpacity} className="absolute inset-0" />
      ) : null}
      {figure === "face" ? (
        <div className={formShell}>
          <ParticleForm
            shape="face"
            background="transparent"
            colour="#f2f2f0"
            interactive={false}
            // Back of head + chest — foam mass only, no face silhouette (eyes/nose/mouth).
            pose={[0.05, 2.55, 0.1]}
            noiseAmount={2}
            pointSize={3.6}
            brightness={1.2}
            density={0.68}
            rotation={0.25}
            zoom={0.88}
            offset={[0.1, -0.16]}
            className="h-full w-full"
          />
        </div>
      ) : null}
      {figure === "marble" ? (
        <ParticleFace reduced={reduced} opacityRef={fieldOpacity} className={marbleClass} />
      ) : null}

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
