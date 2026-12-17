"use client";

import { useRef } from "react";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { gsap } from "@/lib/gsap";
import { wa } from "@/lib/content";

/** Shared black page opening for Services / Plans / About. */
export function PageHeroBand({
  eyebrow,
  title,
  sub,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: readonly string[];
  sub: string;
  primary?: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href?: string; external?: boolean; onClick?: () => void };
}) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  const lines = title;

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
      className="relative bg-ink px-[var(--pad-x)] pb-[clamp(70px,10vw,130px)] pt-[clamp(130px,22vh,210px)] text-white"
    >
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
    </section>
  );
}
