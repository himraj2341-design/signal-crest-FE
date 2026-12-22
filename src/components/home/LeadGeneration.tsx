import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/home/SectionHeading";

const JOURNEY = [
  {
    stage: "Attract",
    title: "Generate genuine interest",
    body: "Consumers find us through relevant content and offers, and choose to start an application or request because it fits a need they already have.",
  },
  {
    stage: "Qualify",
    title: "Confirm the details",
    body: "Contact information is checked, duplicates are removed and each request is reviewed against the criteria advertisers have set.",
  },
  {
    stage: "Connect",
    title: "Match with the right advertiser",
    body: "Qualified requests are routed in real time to the advertiser best placed to help, with the consumer's consent recorded along the way.",
  },
];

const STANDARDS = [
  "Consumers opt in. We never buy or sell anonymous lists.",
  "Each lead carries a clear record of its source and consent.",
  "Advertisers set the eligibility rules; we enforce them before delivery.",
  "Consumers are only matched with offers relevant to what they asked for.",
  "Reporting is shared openly, including what was filtered out and why.",
];

export function LeadGeneration() {
  return (
    <section aria-labelledby="leads-title" id="lead-generation" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="leads-title"
          eyebrow="Lead generation"
          title="Relevance for consumers. Quality for advertisers."
          intro={
            <p className="max-w-2xl">
              Our lead generation is built on a simple idea: the best lead is a person who asked to be contacted about
              something they genuinely want. Everything in our process protects that.
            </p>
          }
          className="max-w-3xl"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <ol className="relative lg:col-span-7">
            <span aria-hidden="true" className="absolute top-3 bottom-3 left-[19px] w-px bg-gradient-to-b from-marigold via-plum-300 to-plum-900" />
            {JOURNEY.map((step, i) => (
              <Reveal as="li" key={step.stage} delay={i * 90} className="relative pb-12 pl-16 last:pb-0">
                <span aria-hidden="true" className="absolute top-0 left-0 grid size-10 place-items-center rounded-full border border-line-strong bg-surface">
                  <span className={`size-3 rounded-full ${i === 0 ? "bg-marigold" : i === 1 ? "bg-plum-500" : "bg-plum-900"}`} />
                </span>
                <p className="text-sm font-semibold text-plum-500">{step.stage}</p>
                <h3 className="mt-1 font-serif text-[1.75rem] leading-tight text-plum-950">{step.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="rounded-[16px] border border-line bg-surface p-7 shadow-lift sm:p-9">
              <h3 className="font-serif text-2xl text-plum-950">Our standards</h3>
              <p className="mt-2 text-[0.95rem] text-muted">How we keep the process transparent on both sides.</p>
              <ul className="mt-7 space-y-4">
                {STANDARDS.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-ink-2">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-marigold-600" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
