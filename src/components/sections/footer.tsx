"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { Dotted, Eyebrow } from "@/components/ui/eyebrow";
import { useSite } from "@/components/providers";
import { useGsap } from "@/hooks/use-gsap";
import { useReducedMotionPref } from "@/hooks/use-media-query";
import { FOOTER, LEGAL, MENU, SITE, wa } from "@/lib/content";
import { gsap } from "@/lib/gsap";

/** Footer: contact CTA, nav columns, giant Brike wordmark — no hours. */
export function Footer() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  const { scrollTo } = useSite();
  const pathname = usePathname();
  const router = useRouter();

  const go = (href: string) => {
    if (href === "/" || href === "#top") {
      if (pathname === "/") scrollTo("#top");
      else router.push("/");
      return;
    }
    if (href.startsWith("#")) {
      if (pathname === "/") scrollTo(href);
      else router.push(`/${href}`);
      return;
    }
    if (href.includes("/#") || href.includes("#")) {
      if (pathname === href.split("#")[0] || (href.startsWith("/services") && pathname === "/services")) {
        const hash = href.includes("#") ? `#${href.split("#")[1]}` : href;
        if (pathname === "/services" && hash.startsWith("#")) {
          scrollTo(hash);
          return;
        }
      }
      router.push(href);
      return;
    }
    router.push(href);
  };

  useGsap(
    root,
    () => {
      if (reduced) return;
      gsap.from("[data-f-title] [data-line]", { yPercent: 110, duration: 1.4, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: "[data-f-title]", start: "top 85%" } });
      gsap.from("[data-f-mark]", { yPercent: 40, opacity: 0, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: "[data-f-mark]", start: "top 98%" } });
    },
    [reduced],
  );

  return (
    <footer ref={root} id="contact" data-theme="dark" className="relative z-50 overflow-hidden bg-ink px-[var(--pad-x)] pt-[clamp(40px,5vw,70px)] text-white">
      <div className="border-t border-white/10 pt-[clamp(60px,7vw,110px)]">
        <Eyebrow>{FOOTER.eyebrow}</Eyebrow>
        <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 data-f-title className="text-[clamp(44px,6.2vw,96px)] font-[460] leading-[0.98] tracking-[-0.05em]">
            <span className="line-mask">
              <span data-line>{FOOTER.title[0]}</span>
            </span>
            <span className="line-mask">
              <span data-line>
                <Dotted>{FOOTER.title[1]}</Dotted>
              </span>
            </span>
          </h2>
          <div className="flex max-w-[330px] flex-col items-start gap-5 md:mb-2">
            <p className="text-[14px] leading-[1.55] text-white/70">{FOOTER.text}</p>
            <div className="flex flex-wrap gap-3">
              <PillButton href={wa()} external variant="red-dot">
                Let&apos;s talk
              </PillButton>
              <PillButton href={`mailto:${SITE.email}`} variant="outline">
                Email us
              </PillButton>
            </div>
          </div>
        </div>

        <div className="mt-[clamp(60px,8vw,120px)] grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 text-[13px] md:grid-cols-4">
          <div>
            <p className="mb-4 text-[9px] uppercase tracking-[0.22em] text-white/40">Navigate</p>
            <ul className="space-y-2.5">
              {MENU.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} onClick={(e) => (e.preventDefault(), go(m.href))} className="text-white/75 transition-colors hover:text-white" data-cursor="hide">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[9px] uppercase tracking-[0.22em] text-white/40">Services</p>
            <ul className="space-y-2.5">
              {FOOTER.services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} onClick={(e) => (e.preventDefault(), go(s.href))} className="text-white/75 transition-colors hover:text-white" data-cursor="hide">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[9px] uppercase tracking-[0.22em] text-white/40">Contact</p>
            <ul className="space-y-2.5">
              <li>
                <a href={wa()} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-white/75 hover:text-white" data-cursor="hide">
                  WhatsApp {SITE.whatsappDisplay}
                  <ArrowUpRight className="size-3.5 text-red" />
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="break-all text-white/75 hover:text-white" data-cursor="hide">
                  {SITE.email}
                </a>
              </li>
              <li className="text-white/50">{SITE.city}, South Africa</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[9px] uppercase tracking-[0.22em] text-white/40">Legal</p>
            <ul className="space-y-2.5">
              {LEGAL.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/75 transition-colors hover:text-white" data-cursor="hide">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-4">
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-white/75 hover:text-white" data-cursor="hide">
                    {s.label}
                    <ArrowUpRight className="size-3.5 text-red" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative mt-[clamp(50px,7vw,100px)] select-none overflow-hidden" aria-hidden>
        <p data-f-mark className="font-logo text-[clamp(72px,20vw,300px)] font-bold leading-[0.8] tracking-[-0.05em] text-white/[0.07]">
          {FOOTER.wordmark}
          <span className="text-red/70">.</span>
        </p>
      </div>
      <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-[11px] text-white/40 md:flex-row md:items-center">
        <p>
          © {new Date().getFullYear()} {FOOTER.legal}
        </p>
        <button type="button" onClick={() => scrollTo("#top")} className="inline-flex items-center gap-2 uppercase tracking-[0.2em] hover:text-white" data-cursor="hide">
          Back to top <ArrowUp className="size-3.5" />
        </button>
      </div>
    </footer>
  );
}
