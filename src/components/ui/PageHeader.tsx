import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

export interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
  /** One word in the title, set in the serif italic accent. */
  accent?: string;
  /** Photographic plate behind the title. Same treatment as the homepage hero. */
  image?: string;
}

function titleWithAccent(title: string, accent?: string) {
  if (!accent) return title;
  const index = title.indexOf(accent);
  if (index === -1) return title;
  return (
    <>
      {title.slice(0, index)}
      <span className="accent-word">{accent}</span>
      {title.slice(index + accent.length)}
    </>
  );
}

/** Photographic page intro. The glass navigation sits on the image, as on the homepage. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  className,
  children,
  accent,
  image = '/studio-light.jpg',
}: PageHeaderProps) {
  return (
    <header className={cn('relative min-h-[100svh] overflow-hidden bg-black text-white', className)}>
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_40%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,12,0.88)_0%,rgba(5,7,12,0.62)_42%,rgba(5,7,12,0.28)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#05070c]"
      />
      <div className="relative z-[1] mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-end px-5 pt-32 pb-14 md:px-10 md:pb-16">
        <Reveal>
          <p className="text-micro flex items-center gap-3 text-white/70">
            <span aria-hidden="true" className="size-1.5 bg-orange" />
            {eyebrow}
          </p>
          <h1 className="mt-6 max-w-5xl text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.98] font-medium tracking-[-0.045em] text-white">
            {titleWithAccent(title, accent)}
          </h1>
          {subtitle ? <p className="text-lead mt-6 max-w-xl text-white/75">{subtitle}</p> : null}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
