import {
  siClaude, siElementor, siFigma, siFramer, siGoogleads, siGoogleanalytics, siGsap, siInstagram, siMake, siMeta, siN8n,
  siNextdotjs, siNodedotjs, siReact, siShopify, siSupabase, siTailwindcss, siThreedotjs, siTypescript, siVercel, siWebflow,
  siWoocommerce, siWordpress,
} from "simple-icons";
import type { TechKey } from "@/lib/content";

const paths: Partial<Record<TechKey, string>> = {
  figma: siFigma.path, framer: siFramer.path, nextjs: siNextdotjs.path, react: siReact.path, typescript: siTypescript.path,
  tailwind: siTailwindcss.path, gsap: siGsap.path, three: siThreedotjs.path, node: siNodedotjs.path, supabase: siSupabase.path,
  vercel: siVercel.path, wordpress: siWordpress.path, elementor: siElementor.path, webflow: siWebflow.path, shopify: siShopify.path,
  woocommerce: siWoocommerce.path, claude: siClaude.path, n8n: siN8n.path, make: siMake.path, analytics: siGoogleanalytics.path,
  googleads: siGoogleads.path, meta: siMeta.path, instagram: siInstagram.path,
};

/** Monochrome brand glyph (simple-icons, CC0). OpenAI has no simple-icons glyph, so it gets a neutral spark. */
export function TechIcon({ name, className }: { name: TechKey; className?: string }) {
  const d = paths[name];
  if (!d)
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d={d} />
    </svg>
  );
}
