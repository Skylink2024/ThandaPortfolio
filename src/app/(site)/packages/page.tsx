import type { Metadata } from 'next';
import { SkyFrame } from '@/components/home/sky/frame';
import { Packages } from '@/components/home/sky/packages';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Starter, Business, Get Found on Google, Edit It Yourself and Online Shop. Brike Web, Cape Town. You see the site before you pay.',
  alternates: { canonical: '/packages' },
};

export default function PackagesPage() {
  return (
    <SkyFrame>
      <Packages className="pt-36 md:pt-44" />
    </SkyFrame>
  );
}
