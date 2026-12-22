import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/home/SectionHeading";
import { WaveLines } from "@/components/ui/WaveLines";

const INDUSTRIES = [
  {
    name: "Personal Finance",
    body: "Consumers working on budgets, savings, credit and debt, matched with tools and services that help them do it.",
    tags: ["Credit", "Budgeting", "Debt relief"],
  },
  {
    name: "Lending and Personal Loans",
    body: "Applicants with a defined borrowing need, segmented by amount, purpose and profile before they reach a lender.",
    tags: ["Personal loans", "Installment", "Consolidation"],
  },
  {
    name: "Auto Insurance",
    body: "Drivers shopping for new coverage or a better rate, routed by state, vehicle and coverage interest.",
    tags: ["New policies", "Rate comparison", "State routing"],
  },
  {
    name: "Financial Services",
    body: "Banking, credit and advisory brands looking for consumers who are actively evaluating a financial product.",
    tags: ["Banking", "Credit products", "Advisory"],
  },
  {
    name: "Consumer-Focused Brands",
    body: "Direct-to-consumer companies that need measurable customer acquisition beyond their own channels.",
    tags: ["Subscriptions", "Home services", "Retail offers"],
  },
];

export function Industries() {
  return (
    <section aria-labelledby="industries-title" id="industries" className="relative overflow-hidden border-y border-line bg-paper-2 py-24 sm:py-32">
      <WaveLines className="absolute inset-x-0 top-0 h-[420px] w-full opacity-70" />
      <Container className="relative">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries we serve"
          title="Where consumer decisions carry real weight."
          intro={<p className="max-w-2xl">We focus on categories where relevance matters to the consumer and accuracy matters to the advertiser.</p>}
          className="max-w-3xl"
        />

        <ul className="mt-16 border-t border-line-strong">
          {INDUSTRIES.map((industry, i) => (
            <Reveal as="li" key={industry.name} delay={i * 50} className="group relative border-b border-line-strong">
              <div className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                <h3 className="font-serif text-[1.9rem] leading-tight text-plum-950 transition-transform duration-500 ease-out-soft group-hover:translate-x-2 md:col-span-5 lg:text-[2.25rem]">
                  {industry.name}
                </h3>
                <p className="leading-relaxed text-muted md:col-span-4">{industry.body}</p>
                <ul className="flex flex-wrap gap-2 md:col-span-3 md:justify-end" aria-label={`${industry.name} focus areas`}>
                  {industry.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-plum-900/12 bg-white/60 px-3 py-1 text-xs font-semibold text-plum-700">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <span aria-hidden="true" className="absolute bottom-[-1px] left-0 h-px w-0 bg-marigold transition-[width] duration-700 ease-out-soft group-hover:w-full" />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
