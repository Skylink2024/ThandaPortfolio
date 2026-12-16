'use client';

import VitraPricing from '@/components/ui/vitra-pricing';
import { wa } from '@/lib/home-sky';
import { studioPlans } from '@/lib/studio-plans';

type StudioPricingProps = {
  ctaLabel?: string;
  onChoose?: (id: string) => void;
};

/** Glass price cards over the page background. Without onChoose, a card opens a WhatsApp quote. */
export function StudioPricing({ ctaLabel = 'Request a quote', onChoose }: StudioPricingProps) {
  return (
    <VitraPricing
      plans={studioPlans}
      photo={false}
      currency="R"
      ctaLabel={ctaLabel}
      showBilling={false}
      defaultSelected="business"
      tilt={8}
      onSelect={(plan) => {
        if (onChoose) {
          onChoose(plan.id);
          return;
        }
        window.open(wa(`Hi Thanda, I'd like a quote for the ${plan.name} package.`), '_blank', 'noopener,noreferrer');
      }}
    />
  );
}
