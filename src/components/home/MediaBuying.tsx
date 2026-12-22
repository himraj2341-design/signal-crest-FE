import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/home/SectionHeading";
import { WaveLines } from "@/components/ui/WaveLines";

const STEPS = [
  {
    title: "Audience targeting",
    body: "We define who an offer is for before buying a single impression: intent signals, demographics, geography and the eligibility rules of the advertiser.",
  },
  {
    title: "Creative testing",
    body: "Headlines, angles and landing experiences are tested side by side. Winners scale; the rest are retired quickly and replaced with new ideas.",
  },
  {
    title: "Campaign optimization",
    body: "Bids, budgets and placements are adjusted continuously against the cost and quality targets agreed with the advertiser, not against clicks.",
  },
  {
    title: "Conversion-focused execution",
    body: "Landing pages and forms are built to convert without friction or pressure, so the consumers who complete them are the ones who meant to.",
  },
];

export function MediaBuying() {
  return (
    <section aria-labelledby="media-title" id="media-buying" className="relative overflow-hidden bg-plum-950 py-24 text-white sm:py-32">
      <WaveLines tone="light" className="absolute inset-x-0 bottom-0 h-[380px] w-full" />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            id="media-title"
            tone="light"
            eyebrow="Media buying"
            title={
              <>
                Spend follows <span className="italic text-marigold">performance</span>, not habit.
              </>
            }
            className="lg:col-span-7"
          />
          <p className="self-end text-lg leading-relaxed text-plum-300 lg:col-span-5">
            Our media buyers manage campaigns as a working system: audiences, creative and budget are tuned together, and
            every change is tied to a result the advertiser cares about.
          </p>
        </div>

        <div className="relative mt-20">
          {/* Signal line linking the four stages on large screens */}
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true" className="absolute top-[13px] left-0 hidden h-[60px] w-full lg:block">
            <path d="M12 30 C 100 -6, 160 -6, 250 30 S 400 66, 500 30 S 650 -6, 750 30 S 900 66, 988 30" fill="none" stroke="#eaa53c" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="4 6" />
          </svg>
          <ol className="relative grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100}>
                <span className="relative grid size-[52px] place-items-center rounded-full border border-marigold/50 bg-plum-950 font-serif text-xl text-marigold">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-plum-300">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
