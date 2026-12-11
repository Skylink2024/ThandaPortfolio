import {
  ArrowUpRight,
  CalendarCheck2,
  Camera,
  MapPinned,
  MessageCircle,
  MonitorSmartphone,
  UtensilsCrossed,
} from 'lucide-react';
import { SERVICES, wa, type ServiceIcon } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal, SectionHead } from './reveal';

const ICONS: Record<ServiceIcon, typeof MapPinned> = {
  site: MonitorSmartphone,
  menu: UtensilsCrossed,
  map: MapPinned,
  chat: MessageCircle,
  booking: CalendarCheck2,
  social: Camera,
};

const SPANS = [4, 2, 2, 4, 3, 3] as const;

export function SkyServices() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          id="services-title"
          eyebrow="Services"
          title={
            <>
              Everything online,
              <br />
              <span className="text-sky-deep">made simple.</span>
            </>
          }
          intro="One studio for your website and your social media, designed for small businesses and built to bring in enquiries."
        />
        <ul className="mt-14 grid gap-4 md:grid-cols-6 lg:mt-20">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            const span = SPANS[index] ?? 3;
            const big = span === 4;
            return (
              <li key={service.id} className={span === 4 ? 'md:col-span-4' : span === 3 ? 'md:col-span-3' : 'md:col-span-2'}>
                <Reveal delay={(index % 2) * 0.07} className="h-full">
                  <Glass tilt={big ? 5 : 7} className={`group flex h-full flex-col rounded-[32px] p-7 md:p-8 ${big ? 'glass-strong min-h-[300px]' : 'min-h-[280px]'}`}>
                    <div className="flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-[18px] bg-gradient-to-br from-white/90 to-white/40 text-azure shadow-[inset_0_1px_0_#fff,0_10px_24px_-12px_rgba(8,52,120,.6)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
                        <Icon className="size-6" aria-hidden strokeWidth={1.7} />
                      </span>
                      <span className="text-[13px] font-medium text-ink-3 tabular-nums">0{index + 1}</span>
                    </div>
                    <h3 className={`mt-auto pt-10 font-semibold tracking-[-0.035em] text-ink ${big ? 'text-[30px] md:text-[34px]' : 'text-[24px]'}`}>
                      {service.title}
                    </h3>
                    <p className={`mt-2 leading-relaxed text-ink-2 ${big ? 'max-w-[44ch] text-[16.5px]' : 'text-[15.5px]'}`}>{service.text}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {service.includes.map((item) => (
                        <span key={item} className="rounded-full bg-white/45 px-3 py-1 text-[12.5px] font-medium text-ink/80 shadow-[inset_0_1px_0_rgba(255,255,255,.9)]">
                          {item}
                        </span>
                      ))}
                      <a
                        href={wa(`Hi Thanda, I'd like to ask about ${service.title.toLowerCase()}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto grid size-10 place-items-center rounded-full bg-ink text-white transition-transform duration-300 hover:scale-110"
                        aria-label={`Ask about ${service.title} on WhatsApp (opens in a new tab)`}
                      >
                        <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    </div>
                  </Glass>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
