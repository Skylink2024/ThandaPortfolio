import { Hero } from '@/components/home/Hero';
import { Services } from '@/components/home/Services';
import { PayAfterTimeline } from '@/components/pricing/PayAfterTimeline';
import { FinalCta } from '@/components/home/FinalCta';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services index="01" />
      <PayAfterTimeline index="02" />
      <FinalCta />
    </>
  );
}
