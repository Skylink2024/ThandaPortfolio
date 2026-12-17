"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageHeroBand } from "@/components/sections/page-hero";
import { CategoryPills } from "@/components/ui/category-pills";
import { PillButton } from "@/components/ui/pill-button";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { PLANS_PAGE, wa } from "@/lib/content";
import { ADDONS, OFFERINGS, getOffering, type OfferingId } from "@/lib/offerings";
import { formatZAR } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

function isOfferingId(v: string | null): v is OfferingId {
  return !!v && OFFERINGS.some((o) => o.id === v);
}

export function PlansPageView() {
  const params = useSearchParams();
  const paramService = params.get("service");
  const initial: OfferingId = isOfferingId(paramService) ? paramService : "websites";
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  const [service, setService] = useState<OfferingId>(initial);
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [addons, setAddons] = useState<Record<string, boolean>>({});

  const offering = getOffering(service);
  const showAddons = service === "websites" || service === "webapps";

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-plan-fade]", {
        y: 24,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.05,
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });
    },
    [reduced, service],
  );

  const picks = useMemo(() => offering.options.filter((o) => selected[`${service}:${o.id}`]), [offering, selected, service]);
  const addonPicks = useMemo(() => ADDONS.filter((a) => addons[a.id]), [addons]);

  const onceTotal =
    picks.filter((p) => p.billing !== "month").reduce((sum, p) => sum + p.from, 0) +
    addonPicks.filter((p) => p.billing !== "month").reduce((sum, p) => sum + p.from, 0);
  const monthTotal =
    picks.filter((p) => p.billing === "month").reduce((sum, p) => sum + p.from, 0) +
    addonPicks.filter((p) => p.billing === "month").reduce((sum, p) => sum + p.from, 0);

  const exclusive = service === "websites" || service === "webapps";

  const toggle = (optionId: string) => {
    const key = `${service}:${optionId}`;
    setSelected((prev) => {
      if (exclusive) {
        const next: Record<string, boolean> = { ...prev };
        for (const opt of offering.options) next[`${service}:${opt.id}`] = false;
        next[key] = !prev[key];
        return next;
      }
      return { ...prev, [key]: !prev[key] };
    });
  };

  const toggleAddon = (id: string) => setAddons((prev) => ({ ...prev, [id]: !prev[id] }));

  const changeService = (id: OfferingId) => {
    setService(id);
    if (id !== "websites" && id !== "webapps") setAddons({});
  };

  const lines = [
    ...picks.map((p) => `• ${offering.title}: ${p.title} (from ${formatZAR(p.from)}${p.billing === "month" ? "/mo" : ""})`),
    ...addonPicks.map((p) => `• Add-on: ${p.title} (from ${formatZAR(p.from)}${p.billing === "month" ? "/mo" : ""})`),
  ];
  const waMessage = lines.length
    ? `Hi Brike, I'd like a quote for:\n${lines.join("\n")}\n\nOnce-off from: ${formatZAR(onceTotal)}${monthTotal ? `\nMonthly from: ${formatZAR(monthTotal)}` : ""}`
    : `Hi Brike, I want to talk about ${offering.title} plans.`;

  return (
    <>
      <PageHeroBand
        eyebrow={PLANS_PAGE.eyebrow}
        title={PLANS_PAGE.title}
        sub={PLANS_PAGE.sub}
        primary={{ label: "Talk through my stack", href: wa(waMessage), external: true }}
        secondary={{ label: "See services", href: "/services" }}
        figure="bust"
        bustColour="#e3101b"
      />

      <section ref={root} data-theme="light" className="stack-card relative z-10 bg-paper px-[var(--pad-x)] pb-[clamp(90px,12vw,160px)] pt-[clamp(60px,8vw,110px)] text-black">
        {/* Sticky category strip — shares paper with the header when stuck */}
        <div
          data-sticky-chrome="paper"
          data-plan-fade
          className="sticky top-[68px] z-20 -mx-[var(--pad-x)] mb-8 border-b border-black/10 bg-paper/95 px-[var(--pad-x)] py-3 backdrop-blur-md md:top-[76px] md:mb-10"
        >
          <CategoryPills
            tone="paper"
            activeId={service}
            onSelect={(id) => changeService(id as OfferingId)}
            items={OFFERINGS.map((o) => ({ id: o.id, label: o.title }))}
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div data-plan-fade>
            <p className="text-[10px] uppercase tracking-[0.28em] text-black/40">
              <span className="dot-red mr-2 align-middle" />
              {offering.n} · {offering.title}
            </p>
            <h2 className="mt-3 max-w-[20ch] text-[clamp(28px,3.2vw,44px)] font-[450] tracking-[-0.04em]">{offering.lead}</h2>
            <p className="mt-4 max-w-[48ch] text-[14px] leading-relaxed text-black/60">{offering.body[0]}</p>

            <ul className="mt-10 border-t border-black/10">
              {offering.options.map((opt) => {
                const key = `${service}:${opt.id}`;
                const on = !!selected[key];
                return (
                  <li key={opt.id}>
                    <button
                      type="button"
                      onClick={() => toggle(opt.id)}
                      aria-pressed={on}
                      className={cn(
                        "grid w-full grid-cols-[auto_1fr] items-start gap-3 rounded-[16px] border border-transparent px-3 py-4 text-left transition-colors sm:grid-cols-[auto_1fr_auto] sm:gap-4 sm:rounded-none sm:border-0 sm:border-b sm:border-black/10 sm:px-0 sm:py-5",
                        on ? "border-black/10 bg-black/[0.03] text-black sm:bg-transparent" : "text-black/55 active:bg-black/[0.03] sm:hover:text-black",
                      )}
                    >
                      <span className={cn("mt-1 grid size-5 place-items-center rounded-full border transition-colors", on ? "border-red bg-red" : "border-black/25")} aria-hidden>
                        {on ? <span className="size-1.5 rounded-full bg-white" /> : null}
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <span className="text-[clamp(17px,4.5vw,24px)] font-[450] tracking-[-0.03em]">{opt.title}</span>
                          <span className={cn("text-[14px] font-medium tabular-nums tracking-[-0.02em] sm:hidden", on && "text-red")}>
                            {formatZAR(opt.from)}
                            {opt.billing === "month" ? <span className="text-[11px] font-normal text-black/40">/mo</span> : null}
                          </span>
                        </span>
                        <span className="mt-1.5 block max-w-[48ch] text-[13px] leading-relaxed text-black/55">{opt.blurb}</span>
                      </span>
                      <span className={cn("hidden pt-1 text-[15px] font-medium tabular-nums tracking-[-0.02em] sm:block", on && "text-red")}>
                        {formatZAR(opt.from)}
                        {opt.billing === "month" ? <span className="text-[11px] font-normal text-black/40">/mo</span> : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {showAddons ? (
              <div className="mt-12">
                <p className="text-[10px] uppercase tracking-[0.28em] text-black/40">
                  <span className="dot-red mr-2 align-middle" />
                  Add-ons · personalise
                </p>
                <p className="mt-3 max-w-[48ch] text-[14px] text-black/55">
                  Layer SEO, AI or social onto your site — add what you need, skip what you don’t. Your total updates live.
                </p>
                <ul className="mt-6 border-t border-black/10">
                  {ADDONS.map((opt) => {
                    const on = !!addons[opt.id];
                    return (
                      <li key={opt.id}>
                        <button
                          type="button"
                          onClick={() => toggleAddon(opt.id)}
                          aria-pressed={on}
                          className={cn(
                            "grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-black/10 py-4 text-left transition-colors",
                            on ? "text-black" : "text-black/50 hover:text-black",
                          )}
                        >
                          <span className={cn("mt-1 grid size-5 place-items-center rounded-[5px] border transition-colors", on ? "border-red bg-red" : "border-black/25")} aria-hidden>
                            {on ? <span className="text-[10px] leading-none text-white">+</span> : null}
                          </span>
                          <span>
                            <span className="block text-[16px] font-[450] tracking-[-0.02em]">{opt.title}</span>
                            <span className="mt-1 block max-w-[44ch] text-[12px] leading-relaxed text-black/50">{opt.blurb}</span>
                          </span>
                          <span className={cn("pt-0.5 text-[14px] font-medium tabular-nums", on && "text-red")}>
                            {formatZAR(opt.from)}
                            {opt.billing === "month" ? <span className="text-[11px] font-normal text-black/40">/mo</span> : null}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            <p className="mt-6 max-w-[46ch] text-[13px] leading-relaxed text-black/50">{PLANS_PAGE.note}</p>
          </div>

          <aside data-plan-fade className="h-fit rounded-[var(--radius-card)] border border-black/10 bg-white/70 p-7 md:sticky md:top-[9.5rem] md:p-9">
            <p className="text-[10px] uppercase tracking-[0.24em] text-black/40">Your stack</p>
            <h3 className="mt-3 text-[clamp(26px,2.8vw,34px)] font-[450] tracking-[-0.04em]">
              {offering.title}
              <span className="text-red">.</span>
            </h3>

            {picks.length === 0 && addonPicks.length === 0 ? (
              <p className="mt-6 text-[14px] text-black/50">{PLANS_PAGE.empty}</p>
            ) : (
              <ul className="mt-6 space-y-3 border-t border-black/10 pt-5">
                {picks.map((p) => (
                  <li key={p.id} className="flex items-baseline justify-between gap-4 text-[14px]">
                    <span className="text-black/75">{p.title}</span>
                    <span className="tabular-nums text-black/55">
                      {formatZAR(p.from)}
                      {p.billing === "month" ? "/mo" : ""}
                    </span>
                  </li>
                ))}
                {addonPicks.map((p) => (
                  <li key={p.id} className="flex items-baseline justify-between gap-4 text-[14px]">
                    <span className="text-black/75">
                      <span className="text-red">+</span> {p.title}
                    </span>
                    <span className="tabular-nums text-black/55">
                      {formatZAR(p.from)}
                      {p.billing === "month" ? "/mo" : ""}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 border-t border-black/10 pt-6">
              {onceTotal > 0 ? (
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[12px] uppercase tracking-[0.18em] text-black/40">Once-off from</span>
                  <span className="text-[clamp(28px,3vw,40px)] font-medium tracking-[-0.03em] text-red">{formatZAR(onceTotal)}</span>
                </div>
              ) : null}
              {monthTotal > 0 ? (
                <div className={cn("flex items-baseline justify-between gap-4", onceTotal > 0 && "mt-3")}>
                  <span className="text-[12px] uppercase tracking-[0.18em] text-black/40">Monthly from</span>
                  <span className="text-[clamp(22px,2.4vw,30px)] font-medium tracking-[-0.03em]">{formatZAR(monthTotal)}</span>
                </div>
              ) : null}
              {onceTotal === 0 && monthTotal === 0 ? <p className="text-[clamp(28px,3vw,40px)] font-medium tracking-[-0.03em] text-black/25">—</p> : null}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <PillButton href={wa(waMessage)} external variant="dark">
                Request this stack
              </PillButton>
              <PillButton href={`/services#${service}`} variant="outline" className="!border-black/15 !bg-transparent !text-black [&_span:last-child]:!bg-black [&_span:last-child]:!text-white">
                Back to service detail
              </PillButton>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
