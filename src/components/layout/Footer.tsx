import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { COPYRIGHT_YEAR, HOME_SECTIONS, SITE } from "@/lib/site";
import { LEGAL_ROUTES } from "@/lib/legal";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-plum-950 text-white">
      <svg viewBox="0 0 600 300" aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-40 w-[640px] opacity-[0.07]">
        {[60, 110, 160, 210, 260].map((r) => (
          <path key={r} d={`M${300 - r} 300a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" stroke="#fff" strokeWidth="1.5" />
        ))}
      </svg>
      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Signal Crest Media — home" className="inline-block rounded-md">
              <Logo tone="light" />
            </Link>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-plum-300">
              Performance marketing and consumer lead generation for advertisers in personal finance, lending,
              insurance and consumer services across the United States.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-sm font-semibold text-marigold">Company</h2>
              <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                {HOME_SECTIONS.slice(0, 4).map((s) => (
                  <li key={s.id}>
                    <Link href={`/#${s.id}`} className="text-white/75 transition-colors hover:text-white">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-marigold">Work with us</h2>
              <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                {HOME_SECTIONS.slice(4).map((s) => (
                  <li key={s.id}>
                    <Link href={`/#${s.id}`} className="text-white/75 transition-colors hover:text-white">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-sm font-semibold text-marigold">Consumers</h2>
              <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                <li>
                  <Link href="/loan-application" className="text-white/75 transition-colors hover:text-white">
                    Apply for a Loan
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-plum-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {SITE.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href={LEGAL_ROUTES.privacy} className="text-white/75 transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href={LEGAL_ROUTES.terms} className="text-white/75 transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <span className="hidden text-plum-300 md:inline">Serving advertisers and consumers in the United States.</span>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
