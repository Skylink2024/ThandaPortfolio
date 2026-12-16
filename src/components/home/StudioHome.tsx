import { Stage } from '@/components/home/iris/Stage';
import { ContactBand } from '@/components/home/sky/contact';
import { Packages } from '@/components/home/sky/packages';
import { SkyServices } from '@/components/home/sky/services';

export function StudioHome() {
  return (
    <>
      <Stage />
      <SkyServices className="scroll-mt-24 py-20 md:py-28" />
      <Packages className="scroll-mt-24 py-8 md:py-12" />
      <ContactBand className="scroll-mt-24 py-16 md:py-24" />
    </>
  );
}
