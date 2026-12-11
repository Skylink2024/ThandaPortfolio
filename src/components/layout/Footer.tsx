import Link from 'next/link';
import { site } from '@data/site';
import { SocialIcon } from '@/components/ui/SocialIcons';
import { CopyrightYear } from '@/components/layout/CopyrightYear';
import { whatsappLink } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const waHref = whatsappLink(
    site.whatsappNumber,
    "Hi Thanda, I found Brike Web and I'd like a website.",
  );

  return (
    <footer className={cn('bg-navy-900 text-white', className)}>
      <div className="border-t border-white/10">
        <div className="container-brike flex flex-col gap-10 py-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-heading text-[clamp(3.5rem,12vw,7.5rem)] leading-none font-medium tracking-[-0.06em]">
              Brike
              <span className="accent-word on-dark"> Web</span>
            </p>
            <p className="mt-4 max-w-xs text-small text-white/55">{site.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-8 text-small sm:grid-cols-3">
            <ul className="space-y-2">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-2 text-white/70">
              <li>
                <a href={waHref} className="transition-colors hover:text-white" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>{site.location}</li>
              <li>{site.hours}</li>
            </ul>
            <ul className="col-span-2 flex gap-4 sm:col-span-1 sm:flex-col sm:gap-2">
              {site.socials.map((social) =>
                social.placeholder ? null : (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white"
                    >
                      <SocialIcon name={social.label} className="size-4" />
                      {social.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-brike flex flex-col gap-2 py-5 text-small text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> Brike Web
          </p>
          <p>Designed and built in Cape Town.</p>
        </div>
      </div>
    </footer>
  );
}
