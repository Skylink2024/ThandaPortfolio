import { PageHero } from '@/components/home/iris/PageHero';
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

/** Page title in the shared dark design, with the rising words. */
export function PageHeader({ eyebrow, title, subtitle, className, children, accent }: PageHeaderProps) {
  return (
    <div className={cn(className)}>
      <PageHero kicker={eyebrow} title={title} accent={accent?.split(' ')[0]}>
        {subtitle}
      </PageHero>
      {children ? <div className="mx-auto -mt-8 max-w-[1240px] px-5 pb-12 md:px-10">{children}</div> : null}
    </div>
  );
}
