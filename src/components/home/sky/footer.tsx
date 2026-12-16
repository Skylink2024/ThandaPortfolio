import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { HOME, NAV } from '@/lib/home-sky';

export function SkyFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-5 pt-4 pb-10 md:px-8 md:pb-14">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Logo className="text-white" />
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-white/70">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            </li>
          ))}
          <li key="faq">
            <Link href="/faq" className="hover:text-white">
              FAQ
            </Link>
          </li>
          {HOME.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {social.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-white/45">© {year} Brike Web. Cape Town.</p>
      </div>
    </footer>
  );
}
