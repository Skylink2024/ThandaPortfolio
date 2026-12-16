import { ContactBand } from '@/components/home/iris/ContactBand';
import { Brief, Plans } from '@/components/home/iris/HomeFlow';
import { ProcessRail } from '@/components/home/iris/ProcessRail';
import { Stage } from '@/components/home/iris/Stage';

/** Hero, one quiet line, glass plans, process, contact. The galaxy backdrop does the rest. */
export function StudioHome() {
  return (
    <>
      <Stage />
      <Brief />
      <Plans />
      <ProcessRail />
      <ContactBand />
    </>
  );
}
