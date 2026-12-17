import { SiteFrame } from "@/components/shell/SiteFrame";
import { Hero } from "@/components/sections/hero";
import { Disciplines } from "@/components/sections/disciplines";
import { Work } from "@/components/sections/work";
import { Capabilities } from "@/components/sections/capabilities";
import { Process } from "@/components/sections/process";
import { Why } from "@/components/sections/why";
import { Wall } from "@/components/sections/wall";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <SiteFrame>
      <Hero />
      <Disciplines />
      <Work />
      <Capabilities />
      <Process />
      <Why />
      <Wall />
      <Testimonials />
    </SiteFrame>
  );
}
