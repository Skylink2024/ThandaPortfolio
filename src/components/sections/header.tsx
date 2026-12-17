"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { PillButton } from "@/components/ui/pill-button";
import { useSite } from "@/components/providers";
import { MENU, NAV, SITE, wa } from "@/lib/content";
import { cn } from "@/lib/utils";

type Theme = "dark" | "light" | "red";

function isHash(href: string) {
  return href.startsWith("#") || href.includes("/#");
}

function hashTarget(href: string) {
  if (href.startsWith("#")) return href;
  const i = href.indexOf("#");
  return i >= 0 ? href.slice(i) : href;
}

type ChromeBg = "ink" | "paper" | null;

/** Fixed nav: logo + wave badge, centred links, "Let's talk" pill + two-line burger. Recolours per section. */
export function Header() {
  const { scrollTo, setLocked } = useSite();
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<Theme>("dark");
  const [chromeBg, setChromeBg] = useState<ChromeBg>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = 34;
      const secs = document.querySelectorAll<HTMLElement>("[data-theme]");
      let t: Theme = "dark";
      secs.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) t = s.dataset.theme as Theme;
      });
      setTheme(t);
      setScrolled(window.scrollY > 12);

      // Services/Plans: when the category pill bar sticks, fill the header
      // with the same colour so header + filters read as one connected strip.
      const chrome = document.querySelector<HTMLElement>("[data-sticky-chrome]");
      if (!chrome) {
        setChromeBg(null);
        return;
      }
      const kind = chrome.dataset.stickyChrome;
      const headerH = window.innerWidth >= 768 ? 76 : 68;
      const stuck = chrome.getBoundingClientRect().top <= headerH + 0.5;
      setChromeBg(stuck && (kind === "ink" || kind === "paper") ? kind : null);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [pathname]);

  useEffect(() => setLocked(open), [open, setLocked]);

  const go = (href: string) => {
    setOpen(false);
    const run = () => {
      if (href === "/" || href === "#top") {
        if (pathname === "/") scrollTo("#top");
        else router.push("/");
        return;
      }
      if (isHash(href)) {
        const hash = hashTarget(href);
        if (pathname === "/" || href.startsWith("#")) scrollTo(hash);
        else router.push(`/${hash}`);
        return;
      }
      router.push(href);
    };
    setTimeout(run, open ? 350 : 0);
  };

  // When the catalog chrome is stuck, lock text to the strip colour —
  // don't let an open paper panel under the sample point flip the nav black-on-ink.
  const light = chromeBg === "paper" ? true : chromeBg === "ink" ? false : theme === "light";
  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-[background-color,color,border-color,backdrop-filter] duration-300",
          light ? "text-black" : "text-white",
          chromeBg === "ink" && "bg-ink",
          chromeBg === "paper" && "bg-paper",
          !chromeBg && theme === "light" && "border-b border-black/5 bg-paper/95 backdrop-blur-md",
          !chromeBg && theme === "dark" && scrolled && "border-b border-white/5 bg-ink/90 backdrop-blur-md",
          /* Red sections still need an opaque bar once you've scrolled — gradient alone is see-through */
          !chromeBg && theme === "red" && (scrolled ? "border-b border-white/10 bg-red-deep/95 backdrop-blur-md" : "bg-gradient-to-b from-black/35 to-transparent"),
        )}
      >
        <div
          className={cn(
            "relative flex h-[68px] items-center justify-between px-[var(--pad-x)] md:h-[76px]",
            // seam with the sticky category bar below
            chromeBg && (chromeBg === "paper" ? "border-b border-black/5" : "border-b border-white/5"),
          )}
        >
          <div className="flex items-center gap-3">
            <Link href="/" onClick={(e) => (e.preventDefault(), go("/"))} className="block" data-cursor="hide">
              <Logo />
            </Link>
            <span className={cn("hidden h-5 w-px md:block", light ? "bg-black/15" : "bg-white/20")} aria-hidden />
            <span className={cn("hidden size-7 place-items-center rounded-full border md:grid", light ? "border-black/15" : "border-white/20")} aria-hidden>
              <svg viewBox="0 0 24 12" className="w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M1 6c2.5 0 2.5-4 5-4s2.5 8 5 8 2.5-8 5-8 2.5 4 5 4">
                  <animate attributeName="d" dur="2.4s" repeatCount="indefinite" values="M1 6c2.5 0 2.5-4 5-4s2.5 8 5 8 2.5-8 5-8 2.5 4 5 4;M1 6c2.5 0 2.5 3 5 3s2.5-6 5-6 2.5 6 5 6 2.5-3 5-3;M1 6c2.5 0 2.5-4 5-4s2.5 8 5 8 2.5-8 5-8 2.5 4 5 4" />
                </path>
              </svg>
            </span>
          </div>

          <nav aria-label="Primary" className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-9 text-[13px] md:flex">
            {NAV.map((n) => {
              const on = pathname === n.href || pathname.startsWith(`${n.href}/`);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={(e) => (e.preventDefault(), go(n.href))}
                  aria-current={on ? "page" : undefined}
                  className={cn("transition-opacity hover:opacity-100", on ? "opacity-100" : "opacity-85")}
                  data-cursor="hide"
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 md:gap-6">
            <PillButton href={wa()} external size="sm" variant={light ? "dark" : "red-dot"} className="hidden sm:inline-flex">
              Let&apos;s talk
            </PillButton>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="group grid size-10 place-items-center"
              data-cursor="hide"
            >
              <span className="flex w-[22px] flex-col gap-[6px]" aria-hidden>
                <span className="h-[1.5px] w-full bg-current transition-transform duration-500 group-hover:translate-x-[-3px]" />
                <span className="h-[1.5px] w-full bg-current transition-transform duration-500 group-hover:translate-x-[3px]" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[150] flex flex-col bg-ink text-white transition-[clip-path] duration-700 ease-out-expo",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <div className="flex h-[68px] items-center justify-between px-[var(--pad-x)] md:h-[76px]">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full border border-white/20" data-cursor="hide" tabIndex={open ? 0 : -1}>
            <X className="size-4" />
          </button>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-10 px-[var(--pad-x)] pb-10 pt-6 md:flex-row md:items-end">
          <ul className="space-y-1">
            {MENU.map((m, i) => (
              <li key={m.href} className="overflow-hidden">
                <a
                  href={m.href}
                  onClick={(e) => (e.preventDefault(), go(m.href))}
                  tabIndex={open ? 0 : -1}
                  className="group flex items-baseline gap-4 text-[clamp(40px,7vw,96px)] font-medium leading-[1.02] tracking-[-0.04em] transition-transform duration-700 ease-out-expo"
                  style={{ transform: open ? "none" : "translateY(110%)", transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                  data-cursor="hide"
                >
                  <span className="text-[11px] font-normal tracking-[0.2em] text-white/40">0{i + 1}</span>
                  <span className="transition-colors group-hover:text-red">{m.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-5 text-sm text-white/60 md:text-right">
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white md:justify-end" tabIndex={open ? 0 : -1}>
              WhatsApp {SITE.whatsappDisplay} <ArrowUpRight className="size-4 text-red" />
            </a>
            <a href={`mailto:${SITE.email}`} className="block text-white" tabIndex={open ? 0 : -1}>
              {SITE.email}
            </a>
            <p>{SITE.city}, South Africa</p>
          </div>
        </div>
      </div>
    </>
  );
}
