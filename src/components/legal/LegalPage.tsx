import type { ReactNode } from "react";
import Link from "next/link";
import { FileWarning } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LEGAL_DRAFT, LEGAL_ROUTES, PLACEHOLDER } from "@/lib/legal";
import { Placeholder } from "@/components/legal/LegalText";

export type LegalSectionDef = { id: string; title: string; content: ReactNode };

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  sections: LegalSectionDef[];
  current: "privacy" | "terms";
};

export function LegalPage({ eyebrow, title, intro, sections, current }: LegalPageProps) {
  const other =
    current === "privacy"
      ? { href: LEGAL_ROUTES.terms, label: "Terms & Conditions" }
      : { href: LEGAL_ROUTES.privacy, label: "Privacy Policy" };

  return (
    <main>
      <header className="border-b border-line bg-paper-2">
        <Container className="py-14 sm:py-20">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-serif text-title text-plum-950">{title}</h1>
          <p className="mt-5 text-sm font-semibold text-plum-700">
            Last updated: <Placeholder>{PLACEHOLDER.lastUpdated}</Placeholder>
          </p>
          <div className="mt-6 max-w-[68ch] text-lg leading-relaxed text-muted">{intro}</div>

          {LEGAL_DRAFT ? (
            <div role="note" className="mt-8 flex max-w-[68ch] gap-3 rounded-[12px] border border-dashed border-marigold-600/60 bg-marigold-100/50 p-4 text-sm leading-relaxed text-plum-900">
              <FileWarning aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-marigold-600" />
              <p>
                <strong>Draft pending review.</strong> This document has not yet been approved by Signal Crest Media&apos;s
                legal counsel. Highlighted items in brackets are placeholders that will be replaced with verified details
                before publication.
              </p>
            </div>
          ) : null}
        </Container>
      </header>

      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <nav aria-label="On this page" className="lg:col-span-3">
          <details className="group rounded-[12px] border border-line bg-surface p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-bold text-plum-900">On this page</summary>
            <TocList sections={sections} />
          </details>
          <div className="sticky top-28 hidden lg:block">
            <p className="text-sm font-bold text-plum-900">On this page</p>
            <TocList sections={sections} />
            <p className="mt-8 border-t border-line pt-5 text-sm text-muted">
              See also{" "}
              <Link href={other.href} className="font-semibold text-plum-800 underline decoration-marigold decoration-2 underline-offset-4">
                {other.label}
              </Link>
            </p>
          </div>
        </nav>

        <article className="min-w-0 lg:col-span-9">
          <div className="max-w-[70ch]">
            {sections.map((section, i) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 id={`${section.id}-title`} className="font-serif text-[1.75rem] leading-tight text-plum-950">
                  <span className="mr-3 text-marigold-600">{i + 1}.</span>
                  {section.title}
                </h2>
                <div className="legal-prose mt-5">{section.content}</div>
              </section>
            ))}
          </div>
          <p className="mt-6 max-w-[70ch] border-t border-line pt-6 text-sm text-muted lg:hidden">
            See also{" "}
            <Link href={other.href} className="font-semibold text-plum-800 underline decoration-marigold decoration-2 underline-offset-4">
              {other.label}
            </Link>
          </p>
        </article>
      </Container>
    </main>
  );
}

function TocList({ sections }: { sections: LegalSectionDef[] }) {
  return (
    <ol className="mt-3 space-y-1 text-sm">
      {sections.map((section, i) => (
        <li key={section.id}>
          <a href={`#${section.id}`} className="flex gap-2 rounded-md py-1 text-muted transition-colors hover:text-plum-900">
            <span className="w-5 shrink-0 text-plum-300">{i + 1}.</span>
            <span>{section.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
