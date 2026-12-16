import {
  HomeCta,
  HomeMeet,
  HomePrices,
  HomeProcess,
  HomeServices,
  HomeWork,
  WhatWeDo,
} from '@/components/home/iris/HomeSections';
import { Stage } from '@/components/home/iris/Stage';

/** Homepage mirrored from brikeweb.co.za — work, services, process, Thanda, prices, CTA. */
export function StudioHome() {
  return (
    <>
      <Stage />
      <WhatWeDo />
      <HomeWork />
      <HomeServices />
      <HomeProcess />
      <HomeMeet />
      <HomePrices />
      <HomeCta />
    </>
  );
}
