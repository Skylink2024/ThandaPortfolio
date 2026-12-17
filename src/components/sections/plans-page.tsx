"use client";

import { useRef, useState } from "react";
import { packages, type PackageId } from "@data/pricing";
import { PageHeroBand } from "@/components/sections/page-hero";
import { PillButton } from "@/components/ui/pill-button";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { PLANS_PAGE, wa } from "@/lib/content";
import { formatZAR } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function PlansPageView() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  const [active, setActive] = useState<PackageId>(packages.find((p) => p.popular)?.id ?? packages[0]!.id);
  const plan = packages.find((p) => p.id === active) ?? packages[0]!;

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-plan-row]", {
        y: 28,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    [reduced],
  );

  return (
    <>
      <PageHeroBand
        eyebrow={PLANS_PAGE.eyebrow}
        title={PLANS_PAGE.title}
        sub={PLANS_PAGE.sub}
        primary={{ label: "Design my website", href: wa("Hi Brike, I want to pick a plan."), external: true }}
        secondary={{ label: "WhatsApp me", href: wa(), external: true }}
      />

      <section ref={root} data-theme="light" className="stack-card relative z-10 bg-paper px-[var(--pad-x)] pb-[clamp(90px,12vw,160px)] pt-[clamp(70px,9vw,120px)] text-black">
        <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mb-6 text-[10px] uppercase tracking-[0.28em] text-black/45">
              <span className="dot-red mr-2 align-middle" />
              Pick a plan
            </p>
            <ul className="border-t border-black/10">
              {packages.map((p) => {
                const on = p.id === active;
                return (
                  <li key={p.id} data-plan-row>
                    <button
                      type="button"
                      onClick={() => setActive(p.id)}
                      className={cn(
                        "grid w-full grid-cols-[1fr_auto] items-baseline gap-4 border-b border-black/10 py-5 text-left transition-colors md:grid-cols-[1fr_auto_auto] md:gap-8",
                        on ? "text-black" : "text-black/55 hover:text-black",
                      )}
                      data-cursor="hide"
                    >
                      <span className="text-[clamp(22px,2.4vw,32px)] font-[450] tracking-[-0.03em]">
                        {p.name}
                        {p.popular ? <em className="ml-3 font-serif text-[14px] not-italic text-red">Popular</em> : null}
                      </span>
                      <span className="hidden text-[12px] text-black/45 md:block">{p.deliveryTime}</span>
                      <span className={cn("text-[clamp(18px,2vw,26px)] font-medium tracking-[-0.02em]", on && "text-red")}>
                        {formatZAR(p.price)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 max-w-[40ch] text-[13px] leading-relaxed text-black/55">{PLANS_PAGE.note}</p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-black/10 bg-white/60 p-7 md:p-9">
            <p className="text-[10px] uppercase tracking-[0.24em] text-black/40">Included</p>
            <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-[450] tracking-[-0.04em]">
              {plan.name}
              <span className="text-red">.</span>
            </h2>
            <p className="mt-2 text-[14px] text-black/60">{plan.tagline}</p>
            <p className="mt-5 text-[clamp(28px,3vw,36px)] font-medium tracking-[-0.03em]">{formatZAR(plan.price)}</p>
            <p className="mt-1 text-[12px] text-black/45">{plan.deliveryTime} · once-off</p>
            <ul className="mt-7 space-y-3 border-t border-black/10 pt-6 text-[14px] text-black/75">
              {plan.included.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="dot-red mt-1.5 shrink-0" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PillButton href={wa(`Hi Brike, I'm interested in the ${plan.name} plan.`)} external variant="dark">
                Start with {plan.name}
              </PillButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
