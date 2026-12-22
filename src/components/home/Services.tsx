import type { LucideIcon } from "lucide-react";
import { BadgeDollarSign, CarFront, Landmark, Mail, Megaphone, Newspaper, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/home/SectionHeading";

type Service = { title: string; body: string; icon: LucideIcon; points?: string[] };

const CHANNELS: Service[] = [
  {
    title: "First-Party Email Marketing",
    icon: Mail,
    body: "Permission-based email programs sent to opted-in audiences, with offers matched to each subscriber's stated interests.",
    points: ["Consent-based audiences", "Segment-level offer matching", "Deliverability and list hygiene"],
  },
  {
    title: "Native Advertising",
    icon: Newspaper,
    body: "Editorial-style placements across content networks that introduce an offer in the context people are already reading.",
    points: ["Advertorial and pre-lander testing", "Placement and publisher review", "Compliance-reviewed creative"],
  },
  {
    title: "Performance Media Buying",
    icon: Megaphone,
    body: "Paid media bought against conversion goals, with spend shifted daily toward the audiences and placements that perform.",
    points: ["Search, social and display", "Audience and bid strategy", "Budget pacing to target cost"],
  },
];

const PROGRAMS: Service[] = [
  {
    title: "Consumer Lead Generation",
    icon: Users,
    body: "Real-time consumer leads captured through our own forms, validated, and delivered to the advertiser's systems.",
  },
  {
    title: "Personal Loan Lead Generation",
    icon: BadgeDollarSign,
    body: "Applicants actively seeking personal loans, matched to lenders by loan amount, purpose and eligibility criteria.",
  },
  {
    title: "Auto Insurance Lead Generation",
    icon: CarFront,
    body: "Drivers comparing coverage, routed to carriers and agencies that write policies in their state.",
  },
  {
    title: "Financial Services Marketing",
    icon: Landmark,
    body: "Acquisition campaigns for debt relief, credit and other financial products, built around each brand's compliance rules.",
  },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" id="services" className="relative overflow-hidden py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="services-title" eyebrow="Our services" title="Channels that create interest. Programs that convert it." className="lg:col-span-7" />
          <p className="text-lg leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
            We operate the media that reaches consumers and the lead programs that connect them with advertisers, so both
            sides of the funnel are run by one team.
          </p>
        </div>

        <h3 className="mt-16 text-sm font-semibold text-plum-500">Media channels</h3>
        <div className="mt-5 grid gap-px overflow-hidden rounded-[16px] border border-line bg-line md:grid-cols-3">
          {CHANNELS.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal as="article" key={service.title} delay={i * 80} className="group flex flex-col bg-surface p-7 transition-colors duration-500 hover:bg-[#fdfcfe] sm:p-8">
                <span className="grid size-11 place-items-center rounded-full bg-lavender-100 text-plum-800 transition-colors duration-500 group-hover:bg-plum-900 group-hover:text-marigold">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                </span>
                <h4 className="mt-7 font-serif text-[1.6rem] leading-tight text-plum-950">{service.title}</h4>
                <p className="mt-3 leading-relaxed text-muted">{service.body}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-5 text-[0.92rem] text-ink-2">
                  {service.points?.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-marigold" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 rounded-[16px] bg-plum-900 p-7 text-white sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-serif text-3xl">Lead generation programs</h3>
            <p className="text-sm text-plum-300">Delivered in real time, to the advertiser&apos;s specifications</p>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.map((service, i) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={i * 70} className="border-t border-white/15 pt-6">
                  <Icon aria-hidden="true" className="size-6 text-marigold" strokeWidth={1.7} />
                  <h4 className="mt-4 text-lg font-bold leading-snug">{service.title}</h4>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-plum-300">{service.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
