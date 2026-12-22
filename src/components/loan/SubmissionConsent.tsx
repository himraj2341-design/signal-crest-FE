"use client";

import { Fragment } from "react";
import Link from "next/link";
import { AlertCircle, Loader2, RotateCcw } from "lucide-react";
import { CheckboxField } from "@/components/ui/form/CheckboxField";
import { ACKNOWLEDGMENT_PARTS, LEGAL_ROUTES } from "@/lib/legal";
import type { ConsentLanguageState } from "@/components/loan/useConsentLanguage";

const linkClass =
  "font-semibold text-plum-800 underline decoration-marigold decoration-2 underline-offset-4 hover:text-plum-950";

/** Shows the consent text exactly as received; only bare http(s) URLs become links. */
function VerbatimText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]])/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className={`${linkClass} break-all`}>
            {part}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

type Props = {
  consentLanguage: ConsentLanguageState;
  onRetry: () => void;
  consent: boolean;
  onConsentChange: (checked: boolean) => void;
  consentError?: string;
  acknowledged: boolean;
  onAcknowledgedChange: (checked: boolean) => void;
  acknowledgmentError?: string;
  disabled?: boolean;
};

/**
 * Sits directly above the Submit button. Both boxes start unchecked and are only ever
 * ticked by the consumer. The consent text comes from GET /api/consent-language, so the
 * words on screen are the words the backend sends to Freshway Media.
 */
export function SubmissionConsent({
  consentLanguage,
  onRetry,
  consent,
  onConsentChange,
  consentError,
  acknowledged,
  onAcknowledgedChange,
  acknowledgmentError,
  disabled,
}: Props) {
  return (
    <section aria-labelledby="ack-title" className="mt-8 rounded-[14px] border border-line-strong bg-lavender-100/60 p-5 sm:p-6">
      <h3 id="ack-title" className="text-[0.95rem] font-bold text-plum-900">
        Before you submit
      </h3>

      {consentLanguage.state === "ready" ? (
        <fieldset disabled={disabled} className="mt-4">
          <legend className="sr-only">Consent to be contacted</legend>
          <CheckboxField id="consent" checked={consent} onChange={onConsentChange} error={consentError} required>
            <span id="consent-language" className="whitespace-pre-line text-ink">
              <VerbatimText text={consentLanguage.text} />
            </span>
            <span aria-hidden="true" className="ml-0.5 text-marigold-600">*</span>
          </CheckboxField>
          <p className="mt-3 ml-8 text-xs leading-relaxed text-muted">
            Read our{" "}
            <Link href={LEGAL_ROUTES.terms} target="_blank" rel="noopener" className={linkClass}>
              Terms &amp; Conditions<span className="sr-only"> (opens in a new tab)</span>
            </Link>{" "}
            and{" "}
            <Link href={LEGAL_ROUTES.privacy} target="_blank" rel="noopener" className={linkClass}>
              Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
            </Link>
            .
          </p>
        </fieldset>
      ) : consentLanguage.state === "error" ? (
        <div role="alert" className="mt-4 flex flex-col gap-3 rounded-[12px] border border-danger/25 bg-danger-50 p-4 text-sm text-danger sm:flex-row sm:items-center sm:justify-between">
          <p className="flex gap-2">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {consentLanguage.reason === "notConfigured"
              ? "Online applications are not available yet. Please check back soon."
              : "We couldn't load the consent terms. Please check your connection and try again."}
          </p>
          {consentLanguage.reason === "unavailable" ? (
            <button type="button" onClick={onRetry} className="inline-flex items-center gap-1.5 self-start font-semibold underline underline-offset-4 sm:self-auto">
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Try again
            </button>
          ) : null}
        </div>
      ) : (
        <p role="status" className="mt-4 flex items-center gap-2 text-sm text-muted">
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          Loading consent terms…
        </p>
      )}

      <fieldset disabled={disabled} className="mt-6 border-t border-line pt-5">
        <legend className="sr-only">Privacy acknowledgment</legend>
        <CheckboxField
          id="submissionAcknowledgment"
          checked={acknowledged}
          onChange={onAcknowledgedChange}
          error={acknowledgmentError}
          required
        >
          {ACKNOWLEDGMENT_PARTS.map((part, i) =>
            "href" in part ? (
              <Link key={i} href={part.href} target="_blank" rel="noopener" className={linkClass}>
                {part.text}
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
            ) : (
              <span key={i}>{part.text}</span>
            ),
          )}
          <span aria-hidden="true" className="ml-0.5 text-marigold-600">*</span>
        </CheckboxField>
      </fieldset>
    </section>
  );
}
