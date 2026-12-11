import Link from 'next/link';
import { site } from '@data/site';
import { SocialIcon } from '@/components/ui/SocialIcons';
import { CopyrightYear } from '@/components/layout/CopyrightYear';
import { Logo } from '@/components/layout/Logo';
import { whatsappLink } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';

const services = [
  'Website Design',
  'Website Development',
  'E-commerce Development',
  'Website Maintenance',
];

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const waHref = whatsappLink(
    site.whatsappNumber,
    "Hi Thanda, I found Brike Web and I'd like a website.",
  );

  return (
    <footer className={cn('border-t border-white/10 bg-navy-900 text-white', className)}>
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-16 md:px-10 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Brike Web home">
            <Logo tone="dark" className="text-[1.35rem]" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">{site.tagline}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          <div>
            <p className="text-micro text-white/40">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/75 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-micro text-white/40">
              <Link href="/#services" className="transition-colors hover:text-white">
                Services
              </Link>
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-micro text-white/40">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>{site.location}</li>
              <li>{site.hours}</li>
              <li>
                <a href={`mailto:${site.email}`} className="link-draw transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={waHref} className="link-draw transition-colors hover:text-white" target="_blank" rel="noopener noreferrer">
                  WhatsApp {site.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-5 text-sm text-white/45 md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            © <CopyrightYear /> Brike Web
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {site.socials.map((social) =>
              social.placeholder ? null : (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <SocialIcon name={social.label} className="size-3.5" />
                    {social.label}
                  </a>
                </li>
              ),
            )}
          </ul>
          <p className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/pricing" className="transition-colors hover:text-white">
              Pricing
            </Link>
            <Link href="/build" className="transition-colors hover:text-white">
              Design a site
            </Link>
            <Link href="/faq" className="transition-colors hover:text-white">
              FAQ
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
