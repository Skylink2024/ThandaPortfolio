"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowCircle } from "@/components/ui/pill-button";
import { PageHeroBand } from "@/components/sections/page-hero";
import { Process } from "@/components/sections/process";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { DISCIPLINES, SERVICES_PAGE, wa } from "@/lib/content";
import { gsap } from "@/lib/gsap";

export function ServicesPageView() {
  const list = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useGsap(
    list,
    () => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>("[data-svc-row]").forEach((row) => {
        gsap.from(row, {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 88%" },
        });
      });
    },
    [reduced],
  );

  return (
    <>
      <PageHeroBand
        eyebrow={SERVICES_PAGE.eyebrow}
        title={SERVICES_PAGE.title}
        sub={SERVICES_PAGE.sub}
        primary={{ label: SERVICES_PAGE.cta, href: "/packages" }}
        secondary={{ label: "WhatsApp me", href: wa(), external: true }}
      />

      <section ref={list} data-theme="dark" className="relative bg-ink px-[var(--pad-x)] pb-[clamp(80px,10vw,140px)] text-white">
        <ul>
          {DISCIPLINES.items.map((d) => (
            <li key={d.n} data-svc-row className="group relative">
              <span className="absolute inset-x-0 top-0 h-px bg-white/[0.09]" aria-hidden />
              <Link
                href="/packages"
                className="relative grid grid-cols-[28px_1fr_auto] items-center gap-x-4 gap-y-4 rounded-[14px] py-[clamp(22px,2.6vw,38px)] transition-colors duration-500 hover:bg-white/[0.035] md:grid-cols-[48px_minmax(0,34%)_1fr_auto] md:gap-x-6 md:px-3"
                data-cursor="hide"
              >
                <span className="self-start pt-3 text-[10px] tracking-[0.15em] text-white/35">{d.n}</span>
                <span>
                  <span className="flex items-center text-[clamp(28px,3.3vw,50px)] font-[440] leading-[1.05] tracking-[-0.04em]">
                    <span className="dot-red !w-0 opacity-0 transition-all duration-500 ease-out-expo group-hover:mr-3 group-hover:!w-[6px] group-hover:opacity-100" aria-hidden />
                    <span>{d.title}</span>
                  </span>
                  <span className="mt-2 block text-[9.5px] uppercase tracking-[0.2em] text-white/40">{d.sub}</span>
                </span>
                <span className="col-span-3 col-start-1 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-white/65 md:col-span-1 md:col-start-auto">
                  {d.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
                <span className="col-start-3 row-start-1 md:col-start-auto md:row-start-auto">
                  <ArrowCircle />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Process />
    </>
  );
}
