import { HomeCta, HomePrices, HomeServices, WhatWeDo } from '@/components/home/iris/HomeSections';
import { Stage } from '@/components/home/iris/Stage';

/** Homepage: what we do, services, three prices, CTA. */
export function StudioHome() {
  return (
    <>
      <Stage />
      <WhatWeDo />
      <HomeServices />
      <HomePrices />
      <HomeCta />
    </>
  );
}
