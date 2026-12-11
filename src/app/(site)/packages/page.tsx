import type { Metadata } from 'next';
import { SkyFrame } from '@/components/home/sky/frame';
import { Packages } from '@/components/home/sky/packages';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Essential, Business and Social packages from Brike Web. Every project is quoted for your business. No prices listed.',
  alternates: { canonical: '/packages' },
};

export default function PackagesPage() {
  return (
    <SkyFrame>
      <Packages className="pt-36 md:pt-44" />
    </SkyFrame>
  );
}
