import { Eyebrow, Dotted } from "@/components/ui/eyebrow";

export function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: [string, string];
  updated: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <>
      <section data-theme="dark" className="relative bg-ink px-[var(--pad-x)] pb-16 pt-[clamp(130px,22vh,200px)] text-white">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-[clamp(42px,7vw,88px)] font-[460] leading-[0.98] tracking-[-0.05em]">
          <span className="block">{title[0]}</span>
          <Dotted>{title[1]}</Dotted>
        </h1>
        <p className="mt-5 max-w-[42ch] text-[14px] text-white/55">{updated}</p>
      </section>

      <section data-theme="light" className="stack-card relative z-10 bg-paper px-[var(--pad-x)] pb-[clamp(90px,12vw,150px)] pt-[clamp(60px,8vw,100px)] text-black">
        <div className="mx-auto max-w-[760px] space-y-12">
          {sections.map((s) => (
            <article key={s.heading} className="border-t border-black/10 pt-8">
              <h2 className="text-[clamp(22px,2.4vw,30px)] font-[450] tracking-[-0.03em]">
                {s.heading}
                <span className="text-red">.</span>
              </h2>
              <div className="mt-4 space-y-3 text-[15px] leading-[1.65] text-black/65">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
