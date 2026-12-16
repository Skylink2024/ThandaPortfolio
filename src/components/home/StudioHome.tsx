import {
  BusinessAsk,
  HomeAffordable,
  HomeCta,
  HomeFacts,
  HomeProcess,
  WhatWeDo,
} from '@/components/home/iris/HomeSections';
import { Stage } from '@/components/home/iris/Stage';

/** Homepage: hero → promise → orbit facts → constellation → ask → afford → CTA. */
export function StudioHome() {
  return (
    <>
      <Stage />
      <WhatWeDo />
      <HomeFacts />
      <HomeProcess />
      <BusinessAsk />
      <HomeAffordable />
      <HomeCta />
    </>
  );
}
