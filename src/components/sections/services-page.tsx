"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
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
  const shouldScroll = useRef(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as OfferingId;
    if (OFFERINGS.some((o) => o.id === hash)) {
      shouldScroll.current = true;
      setOpen(hash);
    }
  }, []);

  const goTo = (id: OfferingId) => {
    shouldScroll.current = true;
    setOpen(id);
  };

  useEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    // Wait for the previous white panel to collapse so the target offset is correct.
    const id = window.setTimeout(() => {
      const node = document.getElementById(open);
      if (!node) return;
      const y = node.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: "smooth" });
    }, 320);
    return () => window.clearTimeout(id);
  }, [open]);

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

  const index = OFFERINGS.findIndex((o) => o.id === open);
  const active = OFFERINGS[index] ?? OFFERINGS[0]!;
  const prev = OFFERINGS[(index - 1 + OFFERINGS.length) % OFFERINGS.length]!;
  const next = OFFERINGS[(index + 1) % OFFERINGS.length]!;

  return (
    <>
      <PageHeroBand
        eyebrow={SERVICES_PAGE.eyebrow}
        title={SERVICES_PAGE.title}
        sub={SERVICES_PAGE.sub}
        primary={{ label: SERVICES_PAGE.cta, href: `/packages?service=${active.id}` }}
        secondary={{ label: "WhatsApp me", href: wa(), external: true }}
        figure="bust"
      />

      <section ref={list} data-theme="dark" className="relative z-10 bg-ink px-[var(--pad-x)] pb-[clamp(40px,5vw,70px)] text-white">
        {/* Sticky category strip — shares ink with the header when stuck */}
        <div
          data-sticky-chrome="ink"
          className="sticky top-[68px] z-20 -mx-[var(--pad-x)] mb-8 border-b border-white/10 bg-ink px-[var(--pad-x)] py-3 md:top-[76px]"
        >
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {OFFERINGS.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => goTo(o.id)}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors",
                  open === o.id ? "bg-white text-black" : "bg-white/5 text-white/65 hover:text-white",
                )}
              >
                {o.title}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-8 max-w-[52ch] text-[13px] text-white/45">{SERVICES_PAGE.hint}</p>

        <ul className="space-y-3">
          {OFFERINGS.map((item) => {
            const isOpen = open === item.id;
            return (
              <li key={item.id} id={item.id} data-svc-row className="scroll-mt-36">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => goTo(item.id)}
                  className={cn(
                    "group grid w-full grid-cols-[40px_1fr_auto] items-center gap-4 rounded-[18px] border px-4 py-5 text-left transition-colors duration-500 md:grid-cols-[56px_minmax(0,38%)_1fr_auto] md:gap-6 md:px-6",
                    isOpen
                      ? "border-transparent bg-paper text-black"
                      : "border-white/10 bg-transparent text-white/75 hover:border-white/20 hover:text-white",
                  )}
                >
                  <span className={cn("text-[10px] tracking-[0.18em]", isOpen ? "text-black/35" : "text-white/35")}>{item.n}</span>
                  <span>
                    <span className="flex items-center text-[clamp(26px,3.2vw,48px)] font-[440] leading-[1.05] tracking-[-0.04em]">
                      <span className={cn("dot-red mr-0 w-0 opacity-0 transition-all duration-500 ease-out-expo", isOpen && "mr-3 !w-[6px] opacity-100")} aria-hidden />
                      {item.title}
                    </span>
                    <span className={cn("mt-2 block text-[10px] uppercase tracking-[0.22em]", isOpen ? "text-black/40" : "text-white/40")}>{item.short}</span>
                  </span>
                  <span className={cn("col-span-3 hidden flex-wrap gap-x-4 gap-y-1 text-[12px] md:col-span-1 md:flex", isOpen ? "text-black/45" : "text-white/50")}>
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                  <span className={cn("grid size-10 place-items-center rounded-full border transition-all duration-500", isOpen ? "border-red bg-red text-white" : "border-white/15 text-white")}>
                    <ArrowUpRight className={cn("size-4 transition-transform duration-500", isOpen && "rotate-45")} />
                  </span>
                </button>

                <div className={cn("grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-out-expo", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="min-h-0">
                    <div data-theme="light" className="mt-[-2px] rounded-b-[22px] bg-paper px-4 pb-10 pt-2 text-black md:px-8 md:pb-14">
                      <div className="mx-auto max-w-[920px]">
                        <p className="text-[clamp(22px,2.6vw,34px)] font-[440] leading-[1.2] tracking-[-0.03em] text-black/90">{item.lead}</p>
                        <div className="mt-7 space-y-4 text-[15px] leading-[1.7] text-black/65 md:text-[16px]">
                          {item.body.map((p) => (
                            <p key={p} className="max-w-[68ch]">
                              {p}
                            </p>
                          ))}
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                          <PillButton href={`/packages?service=${item.id}`} variant="dark">
                            See prices
                          </PillButton>
                          <PillButton href={wa(`Hi Brike, I want to talk about ${item.title}.`)} external variant="outline" className="!border-black/15 !bg-transparent !text-black [&_span:last-child]:!bg-black [&_span:last-child]:!text-white">
                            Ask on WhatsApp
                          </PillButton>
                        </div>

                        <div className="mt-12 border-t border-black/10 pt-8">
                          <p className="mb-5 text-[10px] uppercase tracking-[0.24em] text-black/40">
                            {item.id === "websites" ? "Website types" : "What you can add"}
                          </p>
                          <ul>
                            {item.options.map((opt) => (
                              <li key={opt.id} className="border-b border-black/10 py-6">
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                                  <h3 className="text-[clamp(20px,2.2vw,28px)] font-[450] tracking-[-0.03em]">
                                    {opt.title}
                                    <span className="text-red">.</span>
                                  </h3>
                                  <p className="shrink-0 text-[14px] text-black/55">
                                    from {formatZAR(opt.from)}
                                    {opt.billing === "month" ? <span className="text-black/35"> /mo</span> : null}
                                  </p>
                                </div>
                                <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.65] text-black/60">{opt.blurb}</p>
                                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                                  {opt.includes.map((inc) => (
                                    <li key={inc} className="flex gap-2.5 text-[13px] text-black/70">
                                      <span className="dot-red mt-1.5 shrink-0" aria-hidden />
                                      <span>{inc}</span>
                                    </li>
                                  ))}
                                </ul>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Easy next / previous service */}
                        <div className="mt-10 flex flex-col gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                          <button type="button" onClick={() => goTo(prev.id)} className="inline-flex items-center gap-2 text-[13px] text-black/60 hover:text-black">
                            <ArrowLeft className="size-3.5" />
                            {prev.title}
                          </button>
                          <Link href={`/packages?service=${item.id}`} className="inline-flex items-center gap-2 text-[14px] text-black/80 hover:text-black">
                            Mount a plan for {item.title}
                            <ArrowUpRight className="size-3.5 text-red" />
                          </Link>
                          <button type="button" onClick={() => goTo(next.id)} className="inline-flex items-center gap-2 text-[13px] text-black/60 hover:text-black sm:justify-end">
                            {next.title}
                            <ArrowRight className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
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
            <p className="mt-3 max-w-[40ch] text-[14px] text-black/60">Open Plans, add what you need, and personalise with SEO, AI or social.</p>
          </div>
          <PillButton href={`/packages?service=${active.id}`} variant="dark">
            Go to Plans
          </PillButton>
        </div>
      </section>
    </>
  );
}
