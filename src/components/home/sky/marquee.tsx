import { MARQUEE } from '@/lib/home-sky';
import { Glass } from './glass';

export function SkyMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {MARQUEE.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className="flex items-center px-6 text-[17px] font-medium tracking-[-0.02em] whitespace-nowrap text-ink/85 md:text-[19px]"
        >
          {item}
          <span aria-hidden="true" className="ml-12 inline-block size-2 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,.35)]" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Who and what we build for" className="relative z-10 -mt-10 px-3 md:-mt-12 md:px-6">
      <Glass className="marquee mx-auto max-w-[1320px] overflow-hidden rounded-full py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </Glass>
    </section>
  );
}
