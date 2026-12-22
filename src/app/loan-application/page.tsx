import type { Metadata } from "next";
import { ClipboardList, EyeOff, FileCheck2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LEGAL_ROUTES } from "@/lib/legal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LoanForm } from "@/components/loan/LoanForm";

export const metadata: Metadata = {
  title: "Apply for a Personal Loan",
  description: "Request a personal loan from $100 to $50,000 with a secure, step-by-step application.",
};

const PROCESS = [
  { title: "Tell us about yourself", body: "Six short steps covering you, your home, your request, your income and your bank." },
  { title: "Review everything", body: "See all of your answers on one screen and edit anything before you submit." },
  { title: "Get matched", body: "Your request is reviewed against lenders' criteria to find options that may fit." },
];

const CHECKLIST = [
  "A valid driver's license or state ID",
  "Your Social Security number",
  "Employer and income details, including your next two pay dates",
  "Your bank's routing and account numbers",
];

export default function LoanApplicationPage() {
  return (
    <main>
      <section aria-labelledby="loan-page-title" className="relative overflow-hidden bg-plum-950 text-white">
        <svg viewBox="0 0 600 300" aria-hidden="true" className="pointer-events-none absolute -right-32 -bottom-24 w-[760px] opacity-[0.12]">
          {[50, 95, 140, 185, 230, 275].map((r) => (
            <path key={r} d={`M${300 - r} 300a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" stroke="#eaa53c" strokeWidth="1.2" />
          ))}
        </svg>
        <Container className="relative pt-14 pb-36 sm:pt-20">
          <Eyebrow tone="light">Personal loan application</Eyebrow>
          <h1 id="loan-page-title" className="enter mt-5 max-w-3xl font-serif text-title text-balance">
            Apply for a personal loan, <span className="italic text-marigold">one clear step</span> at a time.
          </h1>
          <p className="enter mt-6 max-w-2xl text-lg leading-relaxed text-plum-300" style={{ "--enter-delay": "100ms" } as React.CSSProperties}>
            Request between $100 and $50,000. This application gathers the information lenders typically need to review a
            personal loan request, and lets you check every answer before you submit.
          </p>

          <ol className="mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
            {PROCESS.map((item, i) => (
              <li key={item.title} className="border-t border-white/15 pt-5">
                <p className="font-serif text-2xl text-marigold">{i + 1}</p>
                <h2 className="mt-2 font-bold">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-plum-300">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Container className="relative -mt-24 grid gap-8 pb-24 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-8">
          <LoanForm />
        </div>

        <aside className="space-y-5 lg:col-span-4 lg:pt-24" aria-label="Application help">
          <div className="rounded-[16px] border border-line bg-surface p-6">
            <h2 className="flex items-center gap-2.5 font-bold text-plum-900">
              <ClipboardList aria-hidden="true" className="size-5 text-marigold-600" />
              Have these ready
            </h2>
            <ul className="mt-4 space-y-3 text-[0.92rem] leading-relaxed text-ink-2">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-marigold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[16px] bg-lavender-100 p-6">
            <h2 className="flex items-center gap-2.5 font-bold text-plum-900">
              <ShieldCheck aria-hidden="true" className="size-5 text-plum-700" />
              How this form handles your data
            </h2>
            <ul className="mt-4 space-y-3.5 text-[0.92rem] leading-relaxed text-ink-2">
              <li className="flex gap-2.5">
                <EyeOff aria-hidden="true" className="mt-1 size-4 shrink-0 text-plum-500" />
                Social Security and bank numbers are hidden as you type.
              </li>
              <li className="flex gap-2.5">
                <FileCheck2 aria-hidden="true" className="mt-1 size-4 shrink-0 text-plum-500" />
                Your answers are never added to the page address or saved in your browser.
              </li>
              <li className="flex gap-2.5">
                <ShieldCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-plum-500" />
                Nothing is shared until you read the disclosure and give your consent.
              </li>
            </ul>
            <p className="mt-5 border-t border-plum-300/40 pt-4 text-sm text-ink-2">
              Read our{" "}
              <Link href={LEGAL_ROUTES.privacy} target="_blank" rel="noopener" className="font-semibold text-plum-800 underline decoration-marigold underline-offset-2">
                Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
              </Link>{" "}
              and{" "}
              <Link href={LEGAL_ROUTES.terms} target="_blank" rel="noopener" className="font-semibold text-plum-800 underline decoration-marigold underline-offset-2">
                Terms &amp; Conditions<span className="sr-only"> (opens in a new tab)</span>
              </Link>
              .
            </p>
          </div>
        </aside>
      </Container>
    </main>
  );
}
