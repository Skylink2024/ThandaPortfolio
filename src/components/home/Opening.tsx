import { ArrowDown, ArrowRight } from "lucide-react"
import Link from "next/link"
import { ShaderAnimation } from "@/components/ui/shader-animation"
import { wa } from "@/lib/home-sky"

const facts = [
  { value: "4+", label: "Years building websites" },
  { value: "0", label: "Deposit to start" },
  { value: "Days", label: "Not months" },
]

const steps = [
  { n: "01", title: "Talk", text: "Tell us about the business." },
  { n: "02", title: "Design", text: "You see the site before you pay." },
  { n: "03", title: "Build", text: "Clean, fast and ready on a phone." },
  { n: "04", title: "Launch", text: "You pay when you love it." },
]

export function Opening() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <style>{`
        @keyframes open-draw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) {
          .open-line { animation: none !important; }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-0">
        <ShaderAnimation />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_18%_42%,rgba(0,0,0,0.05),rgba(0,0,0,0.62))]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pt-28 pb-8 md:px-10 md:pt-32">
        <div className="grid flex-1 items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,380px)]">
          <div className="max-w-xl text-white">
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[12px] tracking-[0.14em] text-white/80 uppercase backdrop-blur-md">
              Cape Town web studio
            </p>
            <h1 className="mt-6 text-[clamp(2.8rem,5.6vw,5.4rem)] leading-[0.92] font-medium tracking-[-0.05em] text-white">
              Digital experiences.
              <br />
              Built to move businesses forward.
            </h1>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-white/75">
              Websites for small businesses. No deposit. You see it first, and you pay when you love it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-[#12141a]"
              >
                Start your project
                <ArrowRight className="size-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <Link href="/packages" className="text-sm text-white/80 hover:text-white">
                See packages
              </Link>
            </div>
          </div>

          <ul className="grid gap-3">
            {facts.map((fact) => (
              <li
                key={fact.label}
                className="rounded-[22px] border border-white/20 bg-white/10 px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl"
              >
                <p className="text-[2rem] leading-none font-medium tracking-[-0.04em] text-white">{fact.value}</p>
                <p className="mt-2 text-sm text-white/70">{fact.label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 lg:mt-8">
          <div className="open-line mb-4 hidden h-px origin-left bg-gradient-to-r from-cyan-200 via-cyan-100/70 to-transparent lg:block [animation:open-draw_1.8s_cubic-bezier(.16,1,.3,1)_both]" />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li
                key={step.n}
                className="rounded-[22px] border border-white/18 bg-white/10 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl"
              >
                <p className="text-[12px] tracking-[0.16em] text-cyan-100/90">{step.n}</p>
                <p className="mt-2 text-[1.05rem] font-medium text-white">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{step.text}</p>
              </li>
            ))}
          </ol>
          <a
            href="#pricing"
            className="mt-6 flex items-center justify-center gap-2 text-[11px] tracking-[0.2em] text-white/55 uppercase hover:text-white"
          >
            Scroll
            <ArrowDown className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
