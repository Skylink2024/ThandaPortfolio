import { cn } from '@/lib/cn';

export interface LogoProps {
  /** `dark` is for black backgrounds. `light` is for paper. */
  tone?: 'light' | 'dark';
  className?: string;
  priority?: boolean;
}

/** Typographic wordmark. The illustrated mark stays off the chrome. */
export function Logo({ tone = 'light', className }: LogoProps) {
  const onDark = tone === 'dark';

  return (
    <span
      className={cn(
        'font-heading inline-flex items-baseline gap-[0.28em] text-[1.05rem] leading-none font-medium tracking-[-0.045em] sm:text-[1.15rem]',
        onDark ? 'text-white' : 'text-gray-900',
        className,
      )}
    >
      Brike
      <span className={cn('accent-word text-[1.08em]', onDark && 'on-dark')}>Web</span>
    </span>
  );
}
