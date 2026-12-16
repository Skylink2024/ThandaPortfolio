import { ContactBand } from '@/components/home/iris/ContactBand';
import { Examples, Facts, Manifesto, Plans, ServiceRail, Words, Zoom } from '@/components/home/iris/HomeFlow';
import { FaqBand } from '@/components/home/iris/FaqBand';
import { ProcessRail } from '@/components/home/iris/ProcessRail';
import { Stage } from '@/components/home/iris/Stage';
import { Why } from '@/components/home/iris/Why';

export function StudioHome() {
  return (
    <>
      <Stage />
      <Manifesto />
      <Words />
      <ServiceRail />
      <Why />
      <Zoom />
      <Examples />
      <ProcessRail />
      <Facts />
      <Plans />
      <FaqBand />
      <ContactBand />
    </>
  );
}
