import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/home/SectionHeading";
import { ContactForm } from "@/components/home/ContactForm";

const TOPICS = [
  "Advertiser and direct-brand partnerships",
  "Lead generation programs",
  "Media buying and campaign management",
  "General business inquiries",
];

export function Contact() {
  return (
    <section aria-labelledby="contact-title" id="contact" className="relative overflow-hidden border-t border-line bg-paper-2 py-24 sm:py-32">
      <svg viewBox="0 0 600 300" aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-40 w-[700px] opacity-60">
        {[70, 120, 170, 220, 270].map((r) => (
          <path key={r} d={`M${300 - r} 300a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" className="stroke-plum-300/40" strokeWidth="1.2" />
        ))}
      </svg>
      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let's talk about your next campaign."
            intro={
              <p>
                Tell us about your business, the consumers you want to reach and the results you need. Our team will get
                back to you to discuss how we can help.
              </p>
            }
          />
          <h3 className="mt-10 text-sm font-semibold text-plum-500">We can help with</h3>
          <ul className="mt-4 space-y-3">
            {TOPICS.map((topic) => (
              <li key={topic} className="flex items-center gap-3 text-ink-2">
                <span aria-hidden="true" className="h-px w-5 bg-marigold" />
                {topic}
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-sm text-sm leading-relaxed text-muted">
            Looking for a personal loan? Please use our{" "}
            <Link href="/loan-application" className="font-semibold text-plum-800 underline decoration-marigold decoration-2 underline-offset-4">
              loan application
            </Link>{" "}
            instead of this form.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
