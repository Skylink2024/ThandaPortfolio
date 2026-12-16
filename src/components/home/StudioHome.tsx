import {
  HomeAffordable,
  HomeCta,
  HomeFacts,
  HomeProcess,
  WhatWeDo,
} from '@/components/home/iris/HomeSections';
import { Stage } from '@/components/home/iris/Stage';

/** Homepage: hero → promise → glass facts → process → affordability → CTA. */
export function StudioHome() {
  return (
    <>
      <Stage />
      <WhatWeDo />
      <HomeFacts />
      <HomeProcess />
      <HomeAffordable />
      <HomeCta />
    </>
  );
}
