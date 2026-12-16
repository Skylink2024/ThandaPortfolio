import {
  BusinessAsk,
  HomeAffordable,
  HomeCta,
  HomeFacts,
  HomeProcess,
  WhatWeDo,
} from '@/components/home/iris/HomeSections';
import { Marquee } from '@/components/home/iris/fx';
import { Stage } from '@/components/home/iris/Stage';

/** Homepage: hero → promise → typographic facts → process story → ask → close. */
export function StudioHome() {
  return (
    <>
      <Stage />
      <Marquee words={['Talk', 'Design', 'Build', 'Launch']} className="relative z-10" />
      <WhatWeDo />
      <HomeFacts />
      <HomeProcess />
      <BusinessAsk />
      <HomeAffordable />
      <HomeCta />
    </>
  );
}
