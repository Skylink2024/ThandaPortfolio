import { HomeCta, HomePrices, HomeProcess, HomeServices, WhatWeDo } from '@/components/home/iris/HomeSections';
import { Stage } from '@/components/home/iris/Stage';

/** Homepage: promise, services, pay-after journey, prices, CTA. */
export function StudioHome() {
  return (
    <>
      <Stage />
      <WhatWeDo />
      <HomeServices />
      <HomeProcess />
      <HomePrices />
      <HomeCta />
    </>
  );
}
