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
      <main id="content">{children}</main>
      <Footer />
      <Floating />
      <Cursor />
    </>
  );
}
