import {
  HomeAffordable,
  HomeCta,
  HomeProcess,
  HomeServices,
  WhatWeDo,
} from '@/components/home/iris/HomeSections';
import { Stage } from '@/components/home/iris/Stage';

/** Homepage: promise, services, pay-after, affordability, CTA. */
export function StudioHome() {
  return (
    <>
      <Stage />
      <WhatWeDo />
      <HomeServices />
      <HomeProcess />
      <HomeAffordable />
      <HomeCta />
    </>
  );
}
