import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Simple page intro for legacy/admin surfaces — public site uses section heroes. */
export function PageHeader({
  eyebrow,
  title,
  accent,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn('px-[var(--pad-x)] pb-10 pt-28', className)}>
      {eyebrow ? (
        <p className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-white/55">
          <span className="dot-red" />
          {eyebrow}
        </p>
      ) : null}
      <h1 className="max-w-[18ch] text-[clamp(2.4rem,5vw,4.5rem)] font-[480] leading-[0.98] tracking-[-0.05em] text-white">
        {title}
        {accent ? <span className="text-red">.</span> : null}
      </h1>
      {children ? <div className="mt-5 max-w-[42ch] text-[14px] text-white/65">{children}</div> : null}
    </header>
  );
}
