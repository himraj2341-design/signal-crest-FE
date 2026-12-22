import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/home/SectionHeading";

const PILLARS = [
  {
    title: "Performance-driven marketing",
    body: "Every campaign is planned around an outcome an advertiser can measure, and budgets follow the placements that deliver it.",
  },
  {
    title: "Quality-focused lead generation",
    body: "We would rather deliver fewer, better-matched consumers than volume that never converts. Validation happens before delivery.",
  },
  {
    title: "Strategic advertiser relationships",
    body: "We learn each partner's products, eligibility rules and goals so traffic is aligned with what they can actually offer.",
  },
  {
    title: "Data-informed execution",
    body: "Creative, audience and placement decisions are made from campaign results, reviewed continuously rather than at month end.",
  },
  {
    title: "Long-term partnerships",
    body: "Steady, explainable growth matters more to us than short spikes. We build programs that can keep running.",
  },
];

export function About() {
  return (
    <section aria-labelledby="about-title" id="about" className="relative border-t border-line bg-surface py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="about-title"
              eyebrow="About us"
              title="Connecting consumers with offers worth their time."
              intro={
                <p>
                  Signal Crest Media is a performance marketing and lead generation company. We reach consumers who are
                  actively looking for financial and commercial products, and connect them with advertisers whose offers
                  genuinely fit.
                </p>
              }
            />
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              For advertisers, that means acquisition you can measure and explain. For consumers, it means a clearer path
              to options that match what they asked for.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {PILLARS.map((pillar, i) => (
            <Reveal as="li" key={pillar.title} delay={i * 60} className="group border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0">
              <div className="flex gap-6">
                <span aria-hidden="true" className="mt-2 h-px w-8 shrink-0 bg-plum-300 transition-[width,background-color] duration-500 group-hover:w-12 group-hover:bg-marigold" />
                <div>
                  <h3 className="font-serif text-[1.65rem] leading-tight text-plum-950">{pillar.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted">{pillar.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
