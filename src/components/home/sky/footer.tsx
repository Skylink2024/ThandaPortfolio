import { Logo } from '@/components/layout/Logo';
import { HOME, NAV, SERVICES, wa } from '@/lib/home-sky';
import { Glass } from './glass';

export function SkyFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-3 pt-10 pb-4 md:px-6 md:pb-6">
      <Glass className="mx-auto max-w-[1320px] rounded-[36px] px-7 py-10 md:px-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo className="text-ink" />
            <p className="mt-4 max-w-[32ch] text-[15px] leading-relaxed text-ink-2">
              Mobile-first websites and social media for small businesses. Based in Cape Town.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {HOME.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-full bg-white/50 px-4 text-[13.5px] font-medium text-ink shadow-[inset_0_1px_0_#fff] hover:bg-white/80"
                  >
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="md:col-span-2 md:col-start-6">
            <p className="text-[13px] font-semibold text-ink-3">Studio</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-ink/85 hover:text-azure">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="text-[13px] font-semibold text-ink-3">Services</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ink/85">
              {SERVICES.map((service) => (
                <li key={service.id}>{service.title}</li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-[13px] font-semibold text-ink-3">Contact</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <a href={wa()} target="_blank" rel="noopener noreferrer" className="text-ink/85 hover:text-azure">
                  {HOME.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${HOME.email}`} className="break-words text-ink/85 hover:text-azure">
                  {HOME.email}
                </a>
              </li>
              <li className="text-ink-2">{HOME.location}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/60 pt-6 text-[13px] text-ink-3 sm:flex-row">
          <p>© {year} Brike Web. All rights reserved.</p>
          <p>Designed &amp; built in Cape Town</p>
        </div>
      </Glass>
    </footer>
  );
}
