import type { Metadata } from 'next';
import { StudioPricing } from '@/components/home/StudioPricing';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Starter, Business, Get Found on Google, Edit It Yourself and Online Shop. Brike Web, Cape Town. You see the site before you pay.',
  alternates: { canonical: '/packages' },
};

export default function PackagesPage() {
  return (
    <div className="pt-8">
      <StudioPricing />
    </div>
  );
}
