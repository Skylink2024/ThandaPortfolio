import { ShaderAnimation } from '@/components/ui/shader-animation';

/** The fluid field behind every page. One canvas, fixed, so the site feels like one place. */
export function SkyBackdrop() {
  return (
    <div aria-hidden="true" className="home-field pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <ShaderAnimation />
      <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_30%,rgba(0,0,0,0.2),rgba(0,0,0,0.72))]" />
    </div>
  );
}
