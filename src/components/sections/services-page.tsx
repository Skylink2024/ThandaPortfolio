"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHeroBand } from "@/components/sections/page-hero";
import { PillButton } from "@/components/ui/pill-button";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { SERVICES_PAGE, wa } from "@/lib/content";
import { OFFERINGS, type OfferingId } from "@/lib/offerings";
import { formatZAR } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function ServicesPageView() {
  const list = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  const [open, setOpen] = useState<OfferingId>("websites");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as OfferingId;
    if (OFFERINGS.some((o) => o.id === hash)) setOpen(hash);
  }, []);

  useGsap(
    list,
    () => {
      if (reduced) return;
      gsap.from("[data-svc-row]", {
        y: 36,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.07,
        scrollTrigger: { trigger: list.current, start: "top 82%" },
      });
    },
    [reduced],
  );

  const active = OFFERINGS.find((o) => o.id === open) ?? OFFERINGS[0]!;

  return (
    <>
      <PageHeroBand
        eyebrow={SERVICES_PAGE.eyebrow}
        title={SERVICES_PAGE.title}
        sub={SERVICES_PAGE.sub}
        primary={{ label: SERVICES_PAGE.cta, href: `/packages?service=${open}` }}
        secondary={{ label: "WhatsApp me", href: wa(), external: true }}
      />

      <section ref={list} data-theme="dark" className="relative bg-ink px-[var(--pad-x)] pb-[clamp(40px,5vw,70px)] text-white">
        <p className="mb-8 max-w-[48ch] text-[13px] text-white/45">{SERVICES_PAGE.hint}</p>
        <ul>
          {OFFERINGS.map((item) => {
            const isOpen = open === item.id;
            return (
              <li key={item.id} id={item.id} data-svc-row className="scroll-mt-28 border-t border-white/10">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(item.id)}
                  className={cn(
                    "group grid w-full grid-cols-[40px_1fr_auto] items-center gap-4 py-6 text-left transition-colors md:grid-cols-[56px_minmax(0,34%)_1fr_auto] md:gap-6",
                    isOpen ? "text-white" : "text-white/70 hover:text-white",
                  )}
                  data-cursor="hide"
                >
                  <span className="text-[10px] tracking-[0.18em] text-white/35">{item.n}</span>
                  <span>
                    <span className="flex items-center text-[clamp(26px,3.2vw,48px)] font-[440] leading-[1.05] tracking-[-0.04em]">
                      <span className={cn("dot-red mr-0 w-0 opacity-0 transition-all duration-500 ease-out-expo", isOpen && "mr-3 !w-[6px] opacity-100")} aria-hidden />
                      {item.title}
                    </span>
                    <span className="mt-2 block text-[10px] uppercase tracking-[0.22em] text-white/40">{item.short}</span>
                  </span>
                  <span className="col-span-3 hidden flex-wrap gap-x-4 gap-y-1 text-[12px] text-white/50 md:col-span-1 md:flex">
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                  <span className={cn("grid size-10 place-items-center rounded-full border border-white/15 transition-all duration-500", isOpen && "border-red bg-red")}>
                    <ArrowUpRight className={cn("size-4 transition-transform duration-500", isOpen && "rotate-45")} />
                  </span>
                </button>

                <div
                  className={cn(
                    "grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-out-expo",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-h-0">
                    <div className="grid gap-10 pb-12 md:grid-cols-[minmax(0,0.95fr)_1.05fr] md:gap-14">
                      <div>
                        <p className="text-[clamp(18px,2vw,24px)] font-[440] leading-[1.25] tracking-[-0.02em] text-white/90">{item.lead}</p>
                        <div className="mt-5 space-y-3 text-[14px] leading-[1.6] text-white/60">
                          {item.body.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                          <PillButton href={`/packages?service=${item.id}`} variant="red-dot">
                            See prices
                          </PillButton>
                          <PillButton href={wa(`Hi Brike, I want to talk about ${item.title}.`)} external variant="outline">
                            Ask on WhatsApp
                          </PillButton>
                        </div>
                      </div>

                      <div className="border-t border-white/10 md:border-t-0 md:border-l md:pl-10">
                        <p className="mb-4 text-[10px] uppercase tracking-[0.24em] text-white/40">
                          {item.id === "websites" ? "Website types" : "What you can add"}
                        </p>
                        <ul className="space-y-0">
                          {item.options.map((opt) => (
                            <li key={opt.id} className="border-b border-white/10 py-4">
                              <div className="flex items-baseline justify-between gap-4">
                                <h3 className="text-[16px] font-[450] tracking-[-0.02em]">{opt.title}</h3>
                                <p className="shrink-0 text-[13px] text-white/55">
                                  from {formatZAR(opt.from)}
                                  {opt.billing === "month" ? <span className="text-white/35"> /mo</span> : null}
                                </p>
                              </div>
                              <p className="mt-1.5 max-w-[48ch] text-[13px] leading-relaxed text-white/55">{opt.blurb}</p>
                              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/40">
                                {opt.includes.slice(0, 4).map((inc) => (
                                  <li key={inc}>{inc}</li>
                                ))}
                              </ul>
                            </li>
                          ))}
                        </ul>
                        <Link href={`/packages?service=${item.id}`} className="mt-6 inline-flex items-center gap-2 text-[13px] text-white/80 hover:text-white" data-cursor="hide">
                          Mount a plan for {item.title}
                          <ArrowUpRight className="size-3.5 text-red" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="border-t border-white/10" />
      </section>

      <section data-theme="light" className="stack-card relative z-10 bg-paper px-[var(--pad-x)] py-[clamp(70px,9vw,120px)] text-black">
        <div className="mx-auto flex max-w-[900px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-black/40">
              <span className="dot-red mr-2 align-middle" />
              Next step
            </p>
            <h2 className="mt-4 text-[clamp(32px,4vw,52px)] font-[450] tracking-[-0.04em]">
              Ready to mount your stack
              <span className="text-red">.</span>
            </h2>
            <p className="mt-3 max-w-[40ch] text-[14px] text-black/60">Open Plans, pick what you need, and see a clear starting investment before we talk.</p>
          </div>
          <PillButton href={`/packages?service=${active.id}`} variant="dark">
            Go to Plans
          </PillButton>
        </div>
      </section>
    </>
  );
}
