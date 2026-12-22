import Link from "next/link";
import { CheckCircle2, Clock, Info, Loader2 } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export type Outcome =
  | { kind: "accepted"; leadId?: string; redirecting: boolean }
  | { kind: "declined"; leadId?: string }
  | { kind: "duplicate"; leadId?: string }
  | { kind: "uncertain"; requestId?: string };

const COPY = {
  accepted: {
    icon: CheckCircle2,
    tone: "bg-plum-900 text-marigold",
    title: "Application received",
    body: "Thank you. Your application was submitted successfully.",
  },
  declined: {
    icon: Info,
    tone: "bg-lavender-100 text-plum-700",
    title: "We couldn't find a match right now",
    body: "Thank you for applying. Your application was reviewed, but we weren't able to match it with an offer at this time.",
  },
  duplicate: {
    icon: Info,
    tone: "bg-lavender-100 text-plum-700",
    title: "We already have your application",
    body: "It looks like this application was already submitted, so there's no need to send it again.",
  },
  uncertain: {
    icon: Clock,
    tone: "bg-marigold-100 text-marigold-600",
    title: "Your application is still being processed",
    body: "This is taking longer than usual and we didn't get a final answer. Please don't submit the application again — it may already be with a lender, and submitting twice can create duplicate requests.",
  },
} as const;

/**
 * Final screen after POST /api/leads. None of these states offer a "submit again" path:
 * declined, duplicate and timed-out applications must not be resent.
 */
export function SubmissionOutcome({ outcome }: { outcome: Outcome }) {
  const copy = COPY[outcome.kind];
  const Icon = copy.icon;
  const reference = outcome.kind === "uncertain" ? outcome.requestId : outcome.leadId;
  const redirecting = outcome.kind === "accepted" && outcome.redirecting;

  return (
    <div role="status" aria-live="polite" className="rounded-[20px] border border-line bg-surface p-7 shadow-float sm:p-10">
      <span className={`grid size-12 place-items-center rounded-full ${copy.tone}`}>
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <h2 className="mt-6 font-serif text-3xl text-plum-950">{copy.title}</h2>
      <p className="mt-4 max-w-xl leading-relaxed text-muted">{copy.body}</p>

      {redirecting ? (
        <p className="mt-5 flex items-center gap-2 font-semibold text-plum-800">
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          Taking you to your offer page…
        </p>
      ) : null}

      {reference ? (
        <p className="mt-5 text-sm text-muted">
          Reference: <span className="font-mono text-ink-2">{reference}</span>
        </p>
      ) : null}

      {!redirecting ? (
        <div className="mt-8">
          <Link href="/" className={buttonClasses("plum")}>
            Back to home
          </Link>
        </div>
      ) : null}
    </div>
  );
}
