import { Stage } from '@/components/home/iris/Stage';
import { NightCall, NightFacts, NightPlans, NightProcess, NightServices } from '@/components/home/iris/Sections';

export function StudioHome() {
  return (
    <>
      <Stage />
      <NightFacts />
      <NightServices />
      <NightProcess />
      <NightPlans />
      <NightCall />
    </>
  );
}
