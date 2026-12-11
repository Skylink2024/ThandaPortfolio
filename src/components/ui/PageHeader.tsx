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
  /** Kept so older calls still type-check. The header is type on the same ground as the nav. */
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

/** Quiet page title on the same dark ground as the navigation. */
export function PageHeader({ eyebrow, title, subtitle, className, children, accent }: PageHeaderProps) {
  return (
    <header className={cn('px-5 pt-32 pb-16 text-[#10283c] md:px-10 md:pt-40 md:pb-20', className)}>
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal>
          <p className="text-micro flex items-center gap-3 text-[#10283c]/55">
            <span aria-hidden="true" className="size-1.5 bg-orange" />
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.02] font-medium tracking-[-0.045em]">
            {titleWithAccent(title, accent)}
          </h1>
          {subtitle ? <p className="text-lead mt-5 max-w-xl text-[#10283c]/75">{subtitle}</p> : null}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
