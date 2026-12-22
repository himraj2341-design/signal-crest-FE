import { Handshake, Target, TrendingUp, Workflow } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/home/SectionHeading";

const PRINCIPLES = [
  {
    icon: Handshake,
    title: "Partnership-focused approach",
    body: "We work directly with lenders, insurers and consumer brands, with one team accountable for your program.",
  },
  {
    icon: Target,
    title: "Campaign alignment",
    body: "Targeting, creative and qualification rules are agreed up front and reflect your products, markets and compliance needs.",
  },
  {
    icon: TrendingUp,
    title: "Quality and performance",
    body: "We measure success by what converts for you, and we adjust sources and placements when quality changes.",
  },
  {
    icon: Workflow,
    title: "Long-term collaboration",
    body: "Regular reviews, shared reporting and gradual scaling, so a program that works today keeps working next year.",
  },
];

export function Partnerships() {
  return (
    <section aria-labelledby="partners-title" id="partnerships" className="relative border-t border-line bg-surface py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            id="partners-title"
            eyebrow="Advertiser partnerships"
            title="We grow when our partners do."
            intro={
              <p>
                Signal Crest Media works with advertisers and direct brands that want a dependable source of qualified
                consumers, and a partner who treats their brand with care.
              </p>
            }
          />
          <figure className="mt-10 border-l-2 border-marigold pl-6">
            <blockquote className="font-serif text-2xl leading-snug text-plum-800 italic">
              &ldquo;Good acquisition is a relationship, not a transaction.&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-sm font-semibold text-plum-500">How we approach every partnership</figcaption>
          </figure>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#contact" variant="plum" arrow>
              Become a Partner
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {PRINCIPLES.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                as="article"
                key={item.title}
                delay={i * 80}
                className={`group rounded-[16px] border border-line bg-paper p-7 transition-[border-color,box-shadow,background-color] duration-500 hover:border-plum-300 hover:bg-surface hover:shadow-lift ${
                  i % 2 === 1 ? "sm:mt-10" : ""
                }`}
              >
                <Icon aria-hidden="true" className="size-6 text-plum-700 transition-colors duration-500 group-hover:text-marigold-600" strokeWidth={1.7} />
                <h3 className="mt-6 text-lg font-bold text-plum-950">{item.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{item.body}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
