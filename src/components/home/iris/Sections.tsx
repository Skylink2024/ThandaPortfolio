import Link from 'next/link';
import { CalendarCheck, Camera, Check, MapPin, MessageCircle, MonitorSmartphone, UtensilsCrossed } from 'lucide-react';
import { packages } from '@data/pricing';
import { Reveal } from '@/components/home/sky/reveal';
import { formatZAR } from '@/lib/format';
import { HOME, SERVICES, wa, type ServiceIcon } from '@/lib/home-sky';

const ICONS: Record<ServiceIcon, typeof Camera> = {
  site: MonitorSmartphone,
  menu: UtensilsCrossed,
  map: MapPin,
  chat: MessageCircle,
  booking: CalendarCheck,
  social: Camera,
};

const FACTS = [
  { value: '4+', label: 'Years building websites' },
  { value: 'R0', label: 'Deposit to start' },
  { value: 'Days', label: 'Not months' },
] as const;

const STEPS = [
  { n: '01', title: 'Talk', text: 'Tell us about the business on WhatsApp.' },
  { n: '02', title: 'Design', text: 'You see the site before you pay anything.' },
  { n: '03', title: 'Build', text: 'Fast, clean and made for the phone first.' },
  { n: '04', title: 'Launch', text: 'You pay once you love it, and it goes live.' },
] as const;

function Head({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro?: string; id: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-[11px] tracking-[0.24em] text-[#a99cff] uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] font-medium tracking-[-0.04em] text-white">
        {title}
      </h2>
      {intro ? <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/60">{intro}</p> : null}
    </Reveal>
  );
}

export function NightFacts() {
  return (
    <section aria-label="Studio facts" className="relative px-5 py-14 md:px-10">
      <ul className="mx-auto grid max-w-[1100px] gap-4 sm:grid-cols-3">
        {FACTS.map((fact, i) => (
          <li key={fact.label}>
            <Reveal delay={i * 0.06} className="night-card rounded-3xl px-7 py-6 text-center">
              <p className="text-[2.4rem] leading-none font-medium tracking-[-0.04em] text-white">{fact.value}</p>
              <p className="mt-2 text-[13px] text-white/55">{fact.label}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function NightServices() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <Head
        id="services-title"
        eyebrow="Services"
        title="Everything your business needs online."
        intro="Websites, menus, maps, WhatsApp, booking and social media. The pieces a Cape Town business needs to be found and contacted."
      />
      <ul className="mx-auto mt-14 grid max-w-[1100px] gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[service.icon];
          return (
            <li key={service.id}>
              <Reveal delay={(i % 3) * 0.06} className="night-card flex h-full flex-col rounded-3xl p-7">
                <span className="grid size-11 place-items-center rounded-2xl bg-[#5b4bff]/20 text-[#c4bbff] shadow-[0_0_24px_rgba(91,75,255,0.35)]">
                  <Icon className="size-5" strokeWidth={1.7} aria-hidden />
                </span>
                <h3 className="mt-8 text-[21px] font-medium tracking-[-0.03em] text-white">{service.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/60">{service.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.includes.map((item) => (
                    <li key={item} className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-white/70">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function NightProcess() {
  return (
    <section aria-labelledby="process-title" className="relative px-5 py-20 md:px-10 md:py-28">
      <Head id="process-title" eyebrow="How it works" title="See it first. Pay when you love it." />
      <div className="relative mx-auto mt-14 max-w-[1100px]">
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-[#8a78ff] to-transparent lg:block"
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:pt-8">
          {STEPS.map((step, i) => (
            <li key={step.n}>
              <Reveal delay={i * 0.06} className="night-card h-full rounded-3xl p-6">
                <p className="font-mono text-[12px] text-[#a99cff]">{step.n}</p>
                <p className="mt-5 text-[19px] font-medium tracking-[-0.02em] text-white">{step.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/60">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function NightPlans() {
  return (
    <section id="plans" aria-labelledby="plans-title" className="relative scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <Head
        id="plans-title"
        eyebrow="Plans"
        title="Five ways to start."
        intro="Every price is once-off in Rand. No deposit, and nothing to pay until you approve your website."
      />
      <ul className="mx-auto mt-14 flex max-w-[1180px] flex-wrap justify-center gap-4">
        {packages.map((pack, i) => (
          <li key={pack.id} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
            <Reveal
              delay={(i % 3) * 0.06}
              className={`night-card flex h-full flex-col rounded-3xl p-7 ${pack.popular ? 'night-card-hot' : ''}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[21px] font-medium tracking-[-0.03em] text-white">{pack.name}</h3>
                {pack.popular ? (
                  <span className="rounded-full bg-[#5b4bff] px-3 py-1 text-[11px] font-medium text-white">Popular</span>
                ) : null}
              </div>
              <p className="mt-2 text-[14px] text-white/55">{pack.tagline}</p>
              <p className="mt-6 text-[2.2rem] leading-none font-medium tracking-[-0.04em] text-white">
                {formatZAR(pack.price)}
                <span className="ml-2 text-[13px] font-normal tracking-normal text-white/45">once-off</span>
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
                {pack.included.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-white/75">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#a99cff]" strokeWidth={2.4} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[12.5px] text-white/45">Delivery: {pack.deliveryTime}</p>
              <a
                href={wa(`Hi Thanda, I'd like a quote for the ${pack.name} package.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  pack.popular
                    ? 'mt-6 inline-flex h-11 items-center justify-center rounded-full bg-white text-[13px] font-medium text-[#0b0b18] hover:bg-white/90'
                    : 'mt-6 inline-flex h-11 items-center justify-center rounded-full border border-white/15 text-[13px] font-medium text-white hover:bg-white/10'
                }
              >
                Request a quote
                <span className="sr-only"> for {pack.name} on WhatsApp (opens in a new tab)</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center">
        <Link href="/pricing" className="text-[13px] text-white/60 underline decoration-white/25 underline-offset-4 hover:text-white">
          Compare every detail and the extras
        </Link>
      </p>
    </section>
  );
}

export function NightCall() {
  return (
    <section aria-labelledby="call-title" className="relative overflow-hidden px-5 py-24 md:px-10 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-1/2 aspect-square w-[min(1100px,160vw)] -translate-x-1/2 -translate-y-[38%] rounded-full border-[3px] border-white/70 shadow-[0_0_80px_20px_rgba(90,60,255,0.6),inset_0_0_80px_10px_rgba(90,60,255,0.45)]"
      />
      <Reveal className="relative mx-auto max-w-2xl text-center">
        <h2 id="call-title" className="text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1] font-medium tracking-[-0.045em] text-white">
          See it before you pay.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/60">
          Tell us about your business on WhatsApp. We&apos;ll recommend the right plan and send a quote.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[13px] font-medium text-[#0b0b18] hover:bg-white/90"
          >
            Chat on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={`mailto:${HOME.email}`}
            className="inline-flex h-11 items-center rounded-full border border-[#5b4bff] bg-[#0d0b2e] px-6 text-[13px] font-medium text-white hover:bg-[#171352]"
          >
            {HOME.email}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
