import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SkyFrame } from '@/components/home/sky/frame';
import { Glass } from '@/components/home/sky/glass';
import { getPublicAbout, portraitSrc, socialsFromAbout } from '@/lib/public-content';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Thanda Manuel, the web developer behind Brike Web in Cape Town.',
  alternates: { canonical: '/about' },
};

const beliefs = [
  { title: 'Keep my word.', body: "If I say it's done Friday, it's done Friday." },
  { title: 'Results over fluff.', body: 'Every website must bring you customers, not just look nice.' },
  { title: 'You come first.', body: 'You see your site before you pay. Always.' },
] as const;

export default async function AboutPage() {
  const about = await getPublicAbout();
  const socials = socialsFromAbout(about);
  const photoSrc = portraitSrc(about);
  const remote = photoSrc.startsWith('http');
  const bio = about.bio?.trim() || '';
  const name = about.name?.trim() || 'Thanda Manuel';

  return (
    <SkyFrame>
      <article className="px-5 pt-32 pb-24 md:px-8 md:pt-40 md:pb-32">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {remote ? (
            <Glass className="overflow-hidden rounded-[32px] lg:col-span-5">
              <Image
                src={photoSrc}
                alt={name}
                width={900}
                height={1120}
                className="aspect-[4/5] w-full object-cover"
                priority
                unoptimized
              />
            </Glass>
          ) : null}
          <div className={remote ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <p className="eyebrow">About</p>
            <h1 className="mt-3 text-[clamp(40px,5.4vw,72px)] leading-[0.98] font-semibold tracking-[-0.045em]">
              Meet {name}
            </h1>
            <p className="mt-4 text-[18px] text-white/70">{about.headline?.trim()}</p>
            <p className="mt-8 max-w-[58ch] text-[17px] leading-relaxed whitespace-pre-wrap text-white/80">{bio}</p>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="mx-auto mt-16 grid max-w-[1240px] gap-4 md:mt-24 md:grid-cols-3">
          {beliefs.map((belief) => (
            <li key={belief.title}>
              <Glass className="h-full rounded-[28px] p-7">
                <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-ink">{belief.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{belief.body}</p>
              </Glass>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-12 max-w-[1240px]">
          <Link href="/contact" className="text-[16px] text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">
            Start a project
          </Link>
        </p>
      </article>
    </SkyFrame>
  );
}
