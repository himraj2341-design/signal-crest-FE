"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import type { FieldErrors, LoanFormData, SectionKey, SubmissionAcknowledgment as Acknowledgment } from "@/types/loan";
import type { LeadSubmissionResult } from "@/types/api";
import { INITIAL_LOAN_FORM } from "@/lib/loan/initial";
import { REVIEW_STEP, STEPS } from "@/lib/loan/steps";
import { validateAll, validateSection } from "@/lib/loan/validation";
import { toLoanApplicationPayload } from "@/lib/loan/payload";
import { safeRedirectUrl, submitLead } from "@/lib/api/leads";
import { ACKNOWLEDGMENT_TEXT } from "@/lib/legal";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { FormProgress } from "@/components/loan/FormProgress";
import { PersonalInformation } from "@/components/loan/PersonalInformation";
import { AddressInformation } from "@/components/loan/AddressInformation";
import { LoanInformation } from "@/components/loan/LoanInformation";
import { EmploymentInformation } from "@/components/loan/EmploymentInformation";
import { BankingInformation } from "@/components/loan/BankingInformation";
import { ReviewStep } from "@/components/loan/ReviewStep";
import { SubmissionConsent } from "@/components/loan/SubmissionConsent";
import { SubmissionOutcome, type Outcome } from "@/components/loan/SubmissionOutcome";
import { useConsentLanguage } from "@/components/loan/useConsentLanguage";

const NO_ACKNOWLEDGMENT: Acknowledgment = { accepted: false, text: "", acceptedAt: "" };
const ACK_ERROR = "Please check this box to confirm before submitting your application.";
const CONSENT_ERROR = "Please read the consent terms above and check the box to submit.";

/** Problems the consumer can fix by trying again later. Their details stay on the page. */
const RETRY_MESSAGES = {
  rateLimited: "We've received several applications from your connection in a short time. Please wait a few minutes and try again.",
  unavailable: "We couldn't process your application right now. Your details are still here, so please try again in a few minutes.",
  invalidUnknown: "Some of your details couldn't be accepted. Please review your answers and try again.",
} as const;

/**
 * 403: the connection, not the application, was refused. Waiting won't help, but turning off
 * a VPN or proxy, or switching to home Wi-Fi or mobile data, can. Details stay on the page.
 */
const IP_MESSAGES = {
  nonUsIp:
    "We can only accept applications from within the United States. If you're in the US and using a VPN or proxy, turn it off and submit again.",
  nonResidentialIp:
    "We can only accept applications sent from a home or mobile internet connection. Please turn off any VPN or proxy, or switch to home Wi-Fi or mobile data, and submit again.",
  unknown:
    "We can only accept applications from a home or mobile internet connection in the United States. Please turn off any VPN or proxy and submit again.",
} as const;

/**
 * Multi-step loan application.
 *
 * Privacy rules this component follows:
 * - State lives only in React memory: nothing is written to localStorage,
 *   sessionStorage, cookies or the URL, and nothing is logged.
 * - Sensitive inputs are masked and have autocomplete disabled.
 * - The application is sent once, in the body of POST /api/leads on our backend,
 *   which forwards it to Freshway Media. After a final answer it is cleared from memory.
 */
export function LoanForm() {
  const [data, setData] = useState<LoanFormData>(INITIAL_LOAN_FORM);
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [acknowledgment, setAcknowledgment] = useState<Acknowledgment>(NO_ACKNOWLEDGMENT);
  const [ackError, setAckError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>();
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  /** Synchronous guard against double clicks; stays locked after a final answer. */
  const submittingRef = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const onReview = step === REVIEW_STEP;
  const { consentLanguage, retry: retryConsentLanguage } = useConsentLanguage(onReview);
  const errorCount = Object.values(errors).filter(Boolean).length + (ackError ? 1 : 0);

  const updateSection = useCallback(
    <S extends SectionKey>(section: S) =>
      <K extends keyof LoanFormData[S]>(field: K, value: LoanFormData[S][K]) => {
        setData((prev) => ({ ...prev, [section]: { ...prev[section], [field]: value } }));
        setErrors((prev) => {
          if (!(field in prev)) return prev;
          const next = { ...prev };
          delete next[field as keyof FieldErrors];
          return next;
        });
      },
    [],
  );

  const moveTo = (index: number) => {
    if (submittingRef.current) return;
    setStep(index);
    setFurthest((f) => Math.max(f, index));
    setErrors({});
    setAckError(undefined);
    setSubmitError(undefined);
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      headingRef.current?.focus({ preventScroll: true });
    });
  };

  const focusFirstError = (found: FieldErrors) => {
    const first = Object.keys(found)[0];
    if (!first) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(first);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      // Radio groups focus their first option.
      const target = el instanceof HTMLInputElement || el instanceof HTMLSelectElement ? el : el?.querySelector("input");
      target?.focus({ preventScroll: true });
    });
  };

  const focusById = (id: string) =>
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
    });

  /** Browser-side metadata, read at the moment the consumer moves to review. */
  const captureMetadata = () => {
    const trustedForm = document.querySelector<HTMLInputElement>('input[name="xxTrustedFormCertUrl"]')?.value ?? "";
    setData((prev) => ({
      ...prev,
      consent: {
        ...prev.consent,
        // The form page itself, without query string, as Freshway requires.
        landingPageUrl: `${window.location.origin}${window.location.pathname}`,
        trustedFormCertificateUrl: trustedForm,
      },
    }));
  };

  /** 400 from the backend: show each message on its field and open the step that holds it. */
  const showServerErrors = (result: Extract<LeadSubmissionResult, { kind: "invalid" }>) => {
    const found: Record<string, string> = {};
    let consentRejected = false;
    for (const { field, message } of result.errors) {
      if (field === "consent") consentRejected = true;
      else if (!found[field] && STEPS.some((s) => field in data[s.key])) found[field] = message;
    }
    const firstField = Object.keys(found)[0];
    if (firstField) {
      moveTo(STEPS.findIndex((s) => firstField in data[s.key]));
      setErrors(found as FieldErrors);
      focusFirstError(found as FieldErrors);
      return;
    }
    if (consentRejected) {
      setData((prev) => ({ ...prev, consent: { ...prev.consent, consent: false } }));
      setErrors({ consent: CONSENT_ERROR });
      focusById("consent");
      return;
    }
    // Only fields the consumer cannot edit were named (e.g. landingPageUrl).
    setSubmitError(RETRY_MESSAGES.invalidUnknown);
  };

  const submit = async () => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError(undefined);
    let final = false;
    try {
      const result = await submitLead(toLoanApplicationPayload(data));
      switch (result.kind) {
        case "accepted": {
          const redirect = safeRedirectUrl(result.redirectUrl);
          final = true;
          setOutcome({ kind: "accepted", leadId: result.leadId, redirecting: Boolean(redirect) });
          // Freshway: when a redirectUrl is present, always send the consumer there.
          if (redirect) window.location.assign(redirect);
          break;
        }
        case "declined":
        case "duplicate":
          final = true;
          setOutcome({ kind: result.kind, leadId: result.leadId });
          break;
        case "uncertain":
          // 504 or a lost answer: the lead may already be sold, so a resubmit is never offered.
          final = true;
          setOutcome({ kind: "uncertain", requestId: result.requestId });
          break;
        case "invalid":
          // moveTo is blocked while submitting; release the lock first.
          submittingRef.current = false;
          showServerErrors(result);
          break;
        case "ipNotAllowed":
          setSubmitError(IP_MESSAGES[result.reason ?? "unknown"]);
          break;
        case "rateLimited":
          setSubmitError(RETRY_MESSAGES.rateLimited);
          break;
        case "unavailable":
        case "notConfigured":
          setSubmitError(RETRY_MESSAGES.unavailable);
          break;
      }
      if (final) {
        // The application has left the browser: drop the sensitive details from memory.
        setData(INITIAL_LOAN_FORM);
        setAcknowledgment(NO_ACKNOWLEDGMENT);
        requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    } finally {
      if (!final) submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const onContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    if (step < REVIEW_STEP) {
      const found = validateSection(STEPS[step].key, data);
      setErrors(found);
      if (Object.keys(found).length) {
        focusFirstError(found);
        return;
      }
      if (step === REVIEW_STEP - 1) captureMetadata();
      moveTo(step + 1);
      return;
    }

    // Review → submit
    const found = validateAll(data);
    if (Object.keys(found).length) {
      const firstField = Object.keys(found)[0];
      const stepWithError = STEPS.findIndex((s) => firstField in data[s.key]);
      moveTo(stepWithError);
      setErrors(found);
      focusFirstError(found);
      return;
    }

    // The consent text must be on screen before anyone can agree to it.
    if (consentLanguage.state !== "ready") {
      focusById("ack-title");
      return;
    }

    // Both boxes are ticked only by the consumer; neither is ever pre-selected.
    const consentMissing = !data.consent.consent;
    if (consentMissing) setErrors({ consent: CONSENT_ERROR });
    if (!acknowledgment.accepted) setAckError(ACK_ERROR);
    if (consentMissing || !acknowledgment.accepted) {
      focusById(consentMissing ? "consent" : "submissionAcknowledgment");
      return;
    }

    void submit();
  };

  const current = onReview ? null : STEPS[step];

  if (outcome) {
    return (
      <div ref={topRef} className="scroll-mt-28">
        <SubmissionOutcome outcome={outcome} />
      </div>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-28">
      <form
        onSubmit={onContinue}
        noValidate
        method="post"
        autoComplete="on"
        aria-labelledby="loan-step-title"
        aria-busy={submitting || undefined}
        className="rounded-[20px] border border-line bg-surface shadow-float"
      >
        {/* Filled by the TrustedForm script once it is configured. Left empty — never fabricated. */}
        <input type="hidden" name="xxTrustedFormCertUrl" id="xxTrustedFormCertUrl" defaultValue="" />

        <div className="border-b border-line p-6 sm:px-9 sm:pt-8 sm:pb-7">
          <FormProgress current={step} furthest={furthest} onJump={moveTo} />
        </div>

        <div key={step} className="step-in p-6 sm:p-9">
          <p className="hidden text-sm font-semibold text-plum-500 md:block">
            {onReview ? "Final check" : `Step ${step + 1} of ${STEPS.length}`}
          </p>
          <h2 id="loan-step-title" ref={headingRef} tabIndex={-1} className="font-serif text-[2rem] leading-tight text-plum-950 outline-none md:mt-1">
            {onReview ? "Review your application" : current?.title}
          </h2>
          <p className="mt-2 text-muted">
            {onReview
              ? "Check your details before submitting. Sensitive numbers are partly hidden."
              : current?.description}
          </p>
          {!onReview ? (
            <p className="mt-4 text-xs text-muted">
              Fields marked <span className="font-bold text-marigold-600">*</span> are required. Others are optional.
            </p>
          ) : null}

          {errorCount > 0 ? (
            <div role="alert" className="mt-6 flex gap-3 rounded-[12px] border border-danger/25 bg-danger-50 p-4 text-sm text-danger">
              <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <p>
                {errorCount === 1 ? "One field needs your attention." : `${errorCount} fields need your attention.`} Please
                review the messages below.
              </p>
            </div>
          ) : null}

          <div className="mt-8">
            {step === 0 && <PersonalInformation values={data.personal} errors={errors} update={updateSection("personal")} />}
            {step === 1 && <AddressInformation values={data.address} errors={errors} update={updateSection("address")} />}
            {step === 2 && <LoanInformation values={data.loan} errors={errors} update={updateSection("loan")} />}
            {step === 3 && <EmploymentInformation values={data.employment} errors={errors} update={updateSection("employment")} />}
            {step === 4 && <BankingInformation values={data.banking} errors={errors} update={updateSection("banking")} />}
            {onReview && (
              <>
                <ReviewStep data={data} onEdit={moveTo} />
                <SubmissionConsent
                  consentLanguage={consentLanguage}
                  onRetry={retryConsentLanguage}
                  disabled={submitting}
                  consent={data.consent.consent}
                  consentError={errors.consent}
                  onConsentChange={(checked) => updateSection("consent")("consent", checked)}
                  acknowledged={acknowledgment.accepted}
                  acknowledgmentError={ackError}
                  onAcknowledgedChange={(checked) => {
                    // Record exactly what was shown, and when — only from the user's own action.
                    setAcknowledgment(
                      checked ? { accepted: true, text: ACKNOWLEDGMENT_TEXT, acceptedAt: new Date().toISOString() } : NO_ACKNOWLEDGMENT,
                    );
                    if (checked) setAckError(undefined);
                  }}
                />
              </>
            )}
          </div>
        </div>

        {submitError ? (
          <div role="alert" className="mx-6 mb-6 flex gap-3 rounded-[12px] border border-danger/25 bg-danger-50 p-4 text-sm text-danger sm:mx-9">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <p>{submitError}</p>
          </div>
        ) : null}

        <div className="flex flex-col-reverse gap-3 border-t border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:px-9">
          {step > 0 ? (
            <button type="button" disabled={submitting} onClick={() => moveTo(step - 1)} className={buttonClasses("outline", "w-full disabled:opacity-60 sm:w-auto")}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back
            </button>
          ) : (
            <span className="hidden sm:block" />
          )}
          <button
            type="submit"
            disabled={submitting || (onReview && consentLanguage.state !== "ready")}
            className={buttonClasses(onReview ? "primary" : "plum", "w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto")}
          >
            {/* On review this must read exactly "Submit": the consent text refers to this button. */}
            {onReview ? (submitting ? "Submitting…" : "Submit") : step === REVIEW_STEP - 1 ? "Review Application" : "Continue"}
            {submitting ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <ButtonArrow />}
          </button>
        </div>
        {submitting ? (
          <p role="status" className="px-6 pb-6 text-sm text-muted sm:px-9">
            Sending your application securely. This can take up to a minute — please keep this page open.
          </p>
        ) : null}
      </form>
    </div>
  );
}
