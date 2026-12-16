'use client';

import VitraPricing from '@/components/ui/vitra-pricing';
import { wa } from '@/lib/home-sky';
import { studioPlans } from '@/lib/studio-plans';

export function StudioPricing() {
  return (
    <VitraPricing
      plans={studioPlans}
      image="/hero-cinematic.jpg"
      currency="R"
      ctaLabel="Request a quote"
      showBilling={false}
      defaultSelected="business"
      tilt={8}
      onSelect={(plan) => {
        window.open(wa(`Hi Thanda, I'd like a quote for the ${plan.name} package.`), '_blank', 'noopener,noreferrer');
      }}
    />
  );
}
