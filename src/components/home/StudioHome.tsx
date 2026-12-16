import { Examples, Facts, Manifesto, Plans, Process, ServiceRail, Words, Zoom } from '@/components/home/iris/HomeFlow';
import { Stage } from '@/components/home/iris/Stage';

export function StudioHome() {
  return (
    <>
      <Stage />
      <Manifesto />
      <Words />
      <ServiceRail />
      <Zoom />
      <Examples />
      <Process />
      <Facts />
      <Plans />
    </>
  );
}
