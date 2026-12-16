import type { Metadata } from 'next';
import { Packages } from '@/components/home/sky/packages';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Starter, Business, Get Found on Google, Edit It Yourself and Online Shop. Brike Web, Cape Town. You see the site before you pay.',
  alternates: { canonical: '/packages' },
};

export default function PackagesPage() {
  return (
    <Packages className="py-10 md:py-14" />
  );
}
