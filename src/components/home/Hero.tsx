import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CrestVisual } from "@/components/home/CrestVisual";

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="grid items-center gap-14 pt-10 pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pt-16 lg:pb-28">
        <div className="lg:col-span-7">
          <p className="enter inline-flex items-center gap-2 rounded-full border border-plum-900/10 bg-white/70 py-1.5 pr-3.5 pl-2 text-[0.8rem] font-semibold text-plum-700" style={delay(0)}>
            <span className="size-1.5 rounded-full bg-marigold" aria-hidden="true" />
            Performance marketing · Lead generation
          </p>

          <h1 id="hero-title" className="enter mt-7 font-serif text-display text-plum-950 text-balance" style={delay(80)}>
            <span className="block">Built on trust.</span>
            <span className="italic text-plum-700">
              Driven by{" "}
              <span className="relative inline-block">
                performance.
                <svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-1.5 left-0 h-3 w-full">
                  <path d="M2 11 C 80 1, 220 1, 298 9" fill="none" className="draw stroke-marigold" strokeWidth="3.5" strokeLinecap="round" pathLength={1} style={{ "--draw-delay": "700ms" } as CSSProperties} />
                </svg>
              </span>
            </span>
          </h1>

          <p className="enter mt-8 max-w-[560px] text-lg leading-relaxed text-muted" style={delay(160)}>
            Signal Crest Media plans and buys media across first-party email, native and performance channels, then
            turns genuine consumer interest into qualified leads for lenders, insurers and financial brands in the United
            States.
          </p>

          <div className="enter mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(240)}>
            <ButtonLink href="/loan-application" arrow>
              Apply for a Loan
            </ButtonLink>
            <ButtonLink href="/#services" variant="outline">
              Explore Our Services
            </ButtonLink>
          </div>

          <dl className="enter mt-14 grid max-w-[560px] grid-cols-1 gap-5 border-t border-line pt-7 sm:grid-cols-3" style={delay(320)}>
            {[
              ["Channels", "Email, native & paid media"],
              ["Focus", "Finance & insurance"],
              ["Market", "United States"],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-xs font-semibold text-plum-500">{term}</dt>
                <dd className="mt-1 text-[0.95rem] font-semibold text-ink-2">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="enter lg:col-span-5" style={delay(200)}>
          <CrestVisual />
        </div>
      </Container>
    </section>
  );
}
