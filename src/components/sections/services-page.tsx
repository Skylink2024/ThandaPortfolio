"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { PageHeroBand } from "@/components/sections/page-hero";
import { CategoryPills } from "@/components/ui/category-pills";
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
    const id = window.setTimeout(() => {
      const node = document.getElementById(open);
      if (!node) return;
      const y = node.getBoundingClientRect().top + window.scrollY - 150;
      window.scrollTo({ top: y, behavior: "smooth" });
    }, 320);
    return () => window.clearTimeout(id);
  }, [open]);

  useGsap(
    list,
    () => {
      if (reduced) return;
      gsap.from("[data-svc-row]", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.06,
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

      <section ref={list} data-theme="dark" className="relative z-10 bg-ink px-[var(--pad-x)] pb-[clamp(48px,6vw,80px)] text-white">
        <div
          data-sticky-chrome="ink"
          className="sticky top-[68px] z-20 -mx-[var(--pad-x)] mb-6 border-b border-white/10 bg-ink/95 px-[var(--pad-x)] py-3 backdrop-blur-md md:top-[76px] md:mb-8"
        >
          <CategoryPills
            tone="ink"
            activeId={open}
            onSelect={(id) => goTo(id as OfferingId)}
            items={OFFERINGS.map((o) => ({ id: o.id, label: o.title }))}
          />
        </div>

        <p className="mb-6 max-w-[40ch] text-[14px] leading-relaxed text-white/50 md:mb-8 md:text-[13px]">{SERVICES_PAGE.hint}</p>

        <ul className="mx-auto max-w-[920px] space-y-3 md:space-y-4">
          {OFFERINGS.map((item) => {
            const isOpen = open === item.id;
            const fromPrice = item.options[0]?.from;
            return (
              <li key={item.id} id={item.id} data-svc-row className="scroll-mt-40">
                <div
                  className={cn(
                    "overflow-hidden rounded-[24px] border transition-colors duration-500",
                    isOpen ? "border-transparent bg-paper text-black" : "border-white/10 bg-white/[0.03] text-white",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => goTo(item.id)}
                    className={cn(
                      "flex w-full items-start gap-4 px-5 py-5 text-left sm:gap-5 sm:px-6 sm:py-6",
                      !isOpen && "active:bg-white/[0.04]",
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <span className={cn("text-[11px] font-medium tabular-nums tracking-[0.2em]", isOpen ? "text-black/40" : "text-white/40")}>
                        {item.n}
                      </span>
                      <span className="mt-2 block text-[clamp(26px,4.5vw,40px)] font-[450] leading-[1.05] tracking-[-0.045em]">
                        {item.title}
                        <span className="text-red">.</span>
                      </span>
                      <span className={cn("mt-1.5 block max-w-[34ch] text-[13px] leading-snug", isOpen ? "text-black/50" : "text-white/50")}>
                        {item.short}
                      </span>
                      <span className="mt-3.5 flex flex-wrap gap-1.5">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className={cn(
                              "rounded-full px-2.5 py-1 text-[11px] tracking-[-0.01em]",
                              isOpen ? "bg-black/[0.06] text-black/60" : "bg-white/[0.08] text-white/60",
                            )}
                          >
                            {t}
                          </span>
                        ))}
                      </span>
                    </div>

                    <span className="flex shrink-0 flex-col items-end justify-between gap-6 self-stretch pt-0.5">
                      {fromPrice != null ? (
                        <span className={cn("text-right", isOpen ? "text-black/55" : "text-white/55")}>
                          <span className="block text-[10px] uppercase tracking-[0.18em] opacity-70">from</span>
                          <span className="mt-0.5 block text-[14px] font-medium tabular-nums tracking-[-0.02em] sm:text-[15px]">
                            {formatZAR(fromPrice)}
                          </span>
                        </span>
                      ) : (
                        <span />
                      )}
                      <span
                        className={cn(
                          "grid size-11 place-items-center rounded-full border transition-all duration-500",
                          isOpen ? "border-red bg-red text-white" : "border-white/20 bg-white/[0.04] text-white",
                        )}
                      >
                        <ChevronDown className={cn("size-4 transition-transform duration-500", isOpen && "rotate-180")} />
                      </span>
                    </span>
                  </button>

                  <div
                    className={cn(
                      "grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-out-expo",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="min-h-0">
                      <div data-theme="light" className="border-t border-black/8 px-5 pb-8 pt-5 text-black sm:px-6 sm:pb-10 md:px-8 md:pb-12">
                        <p className="max-w-[36ch] text-[clamp(20px,3.2vw,30px)] font-[440] leading-[1.25] tracking-[-0.03em] text-black/90">
                          {item.lead}
                        </p>
                        <div className="mt-5 space-y-3.5 text-[15px] leading-[1.65] text-black/65 md:mt-6 md:max-w-[62ch]">
                          {item.body.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                        </div>

                        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                          <PillButton href={`/packages?service=${item.id}`} variant="dark" className="w-full justify-center sm:w-auto">
                            See prices
                          </PillButton>
                          <PillButton
                            href={wa(`Hi Brike, I want to talk about ${item.title}.`)}
                            external
                            variant="outline"
                            className="w-full justify-center !border-black/15 !bg-transparent !text-black sm:w-auto [&_span:last-child]:!bg-black [&_span:last-child]:!text-white"
                          >
                            Ask on WhatsApp
                          </PillButton>
                        </div>

                        <div className="mt-9 md:mt-11">
                          <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-black/40">
                            {item.id === "websites" ? "Website types" : "What you can add"}
                          </p>
                          <ul className="grid gap-3">
                            {item.options.map((opt) => (
                              <li key={opt.id} className="rounded-[18px] border border-black/[0.07] bg-black/[0.03] p-4 sm:p-5">
                                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                                  <h3 className="text-[clamp(18px,3.4vw,24px)] font-[450] tracking-[-0.03em]">
                                    {opt.title}
                                    <span className="text-red">.</span>
                                  </h3>
                                  <p className="shrink-0 text-[14px] font-medium tabular-nums text-black/60">
                                    from {formatZAR(opt.from)}
                                    {opt.billing === "month" ? <span className="font-normal text-black/35"> /mo</span> : null}
                                  </p>
                                </div>
                                <p className="mt-2.5 max-w-[58ch] text-[14px] leading-[1.6] text-black/60">{opt.blurb}</p>
                                <ul className="mt-3.5 grid gap-2 sm:grid-cols-2">
                                  {opt.includes.map((inc) => (
                                    <li key={inc} className="flex gap-2.5 text-[13px] leading-snug text-black/70">
                                      <span className="dot-red mt-1.5 shrink-0" aria-hidden />
                                      <span>{inc}</span>
                                    </li>
                                  ))}
                                </ul>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-8 flex flex-col gap-3 border-t border-black/10 pt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
                          <button type="button" onClick={() => goTo(prev.id)} className="inline-flex min-h-11 items-center gap-2 text-[13px] text-black/60 active:text-black">
                            <ArrowLeft className="size-3.5" />
                            {prev.title}
                          </button>
                          <Link href={`/packages?service=${item.id}`} className="inline-flex min-h-11 items-center gap-2 text-[14px] text-black/80 active:text-black">
                            Mount a plan for {item.title}
                            <ArrowUpRight className="size-3.5 text-red" />
                          </Link>
                          <button type="button" onClick={() => goTo(next.id)} className="inline-flex min-h-11 items-center gap-2 text-[13px] text-black/60 active:text-black sm:justify-end">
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
          <PillButton href={`/packages?service=${active.id}`} variant="dark" className="w-full justify-center sm:w-auto">
            Go to Plans
          </PillButton>
        </div>
      </section>
    </>
  );
}
