import type { ReactNode } from "react";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { Floating } from "@/components/sections/floating";
import { Cursor } from "@/components/ui/cursor";

/** Shared chrome for every public marketing page. */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="content" className="pb-[max(4.5rem,calc(env(safe-area-inset-bottom)+3.5rem))] md:pb-0">
        {children}
      </main>
      <Footer />
      <Floating />
      <Cursor />
    </>
  );
}
