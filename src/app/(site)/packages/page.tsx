import type { Metadata } from 'next';
import { PlansView } from '@/components/home/iris/PlansView';

export const metadata: Metadata = {
  title: 'Plans',
  description:
    'Starter, Business, Get Found on Google, Edit It Yourself and Online Shop. Brike Web, Cape Town. You see the site before you pay.',
  alternates: { canonical: '/packages' },
};

export default function PackagesPage() {
  return <PlansView />;
}
