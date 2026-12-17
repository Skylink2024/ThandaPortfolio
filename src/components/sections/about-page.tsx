"use client";

import { useRef } from "react";
import { PageHeroBand } from "@/components/sections/page-hero";
import { Why } from "@/components/sections/why";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { ABOUT_PAGE, SITE, wa } from "@/lib/content";
import { gsap } from "@/lib/gsap";

export function AboutPageView() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-about-fade]", {
        y: 24,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    [reduced],
  );

  return (
    <>
      <PageHeroBand
        eyebrow={ABOUT_PAGE.eyebrow}
        title={ABOUT_PAGE.title}
        sub={ABOUT_PAGE.sub}
        primary={{ label: "Let's talk", href: wa(), external: true }}
        secondary={{ label: "See services", href: "/services" }}
      />

      <section ref={root} data-theme="dark" className="relative bg-ink px-[var(--pad-x)] pb-[clamp(70px,9vw,120px)] text-white">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div data-about-fade>
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">
              <span className="dot-red mr-2 align-middle" />
              The studio
            </p>
            <p className="mt-5 max-w-[38ch] text-[clamp(22px,2.4vw,32px)] font-[440] leading-[1.2] tracking-[-0.03em] text-white/90">
              One person. One standard. Premium websites and systems for brands that want to look more trusted.
            </p>
          </div>
          <div data-about-fade className="space-y-5 text-[14px] leading-[1.6] text-white/65 md:pt-8">
            <p>
              Based in {SITE.city}. Working with brands across South Africa and beyond. You talk directly to the person who designs and builds the work.
            </p>
            <p>
              Hours: {SITE.hours.map((h) => `${h.days} ${h.time}`).join(" · ")} {SITE.hoursNote}.
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="text-white underline-offset-4 hover:underline">
                {SITE.email}
              </a>
            </p>
          </div>
        </div>

        <ol className="mt-16 grid gap-0 border-t border-white/10 md:grid-cols-2">
          {ABOUT_PAGE.points.map((p) => (
            <li key={p.n} data-about-fade className="border-b border-white/10 py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8">
              <span className="text-[10px] tracking-[0.2em] text-white/35">{p.n}</span>
              <h3 className="mt-2 text-[18px] font-[450] tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-2 text-[13px] text-white/55">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Why />
    </>
  );
}
