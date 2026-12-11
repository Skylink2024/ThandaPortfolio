import { ArrowUpRight, CalendarCheck, Camera, MapPin, MessageCircle, MonitorSmartphone, UtensilsCrossed } from 'lucide-react';
import { cn } from '@/lib/cn';
import { SERVICES, wa, type ServiceIcon } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal, SectionHead } from './reveal';

const ICONS: Record<ServiceIcon, typeof Camera> = {
  site: MonitorSmartphone,
  menu: UtensilsCrossed,
  map: MapPin,
  chat: MessageCircle,
  booking: CalendarCheck,
  social: Camera,
};

export function SkyServices({ className }: { className?: string }) {
  return (
    <section id="services" aria-labelledby="services-title" className={cn('relative scroll-mt-28 px-5 py-28 md:px-8 md:py-40', className)}>
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          id="services-title"
          eyebrow="Services"
          title="What we build."
          intro="Websites, menus, maps, WhatsApp, booking and social media. The pieces a Cape Town business needs to be found and contacted."
        />
        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            return (
              <li key={service.id}>
                <Reveal delay={index * 0.05} className="h-full">
                  <Glass className="flex h-full flex-col rounded-[28px] p-7 md:p-8">
                    <span className="grid size-12 place-items-center rounded-2xl bg-white text-[#102033] shadow-[inset_0_1px_0_#fff]">
                      <Icon className="size-5" aria-hidden strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-10 text-[26px] font-semibold tracking-[-0.035em] text-ink">{service.title}</h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{service.text}</p>
                    <ul className="mt-5 space-y-1.5">
                      {service.includes.map((item) => (
                        <li key={item} className="text-[14.5px] text-ink/85">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <a
                        href={wa(`Hi Thanda, I'd like to ask about ${service.title.toLowerCase()}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="grid size-10 place-items-center rounded-full bg-[#102033] text-white"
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
