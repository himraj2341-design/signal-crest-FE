import type {
  ApiEnvelope,
  LeadDecisionData,
  LeadIpRejectionData,
  LeadSubmissionResult,
  LeadValidationData,
} from "@/types/api";
import type { LoanApplicationPayload } from "@/types/loan";
import { apiUrl, isApiConfigured } from "@/lib/api/config";

/**
 * The backend may call Freshway for up to 30 s per attempt, with retries on 429.
 * Give it more than that before giving up (nginx is set to 90 s).
 */
const SUBMIT_TIMEOUT_MS = 95_000;
const CONSENT_TIMEOUT_MS = 15_000;

async function readEnvelope<T>(response: Response): Promise<ApiEnvelope<T> | null> {
  try {
    return (await response.json()) as ApiEnvelope<T>;
  } catch {
    return null;
  }
}

/** GET /api/consent-language — the exact consent text the backend sends to Freshway. */
export async function fetchConsentLanguage(): Promise<string> {
  if (!isApiConfigured) throw new Error("not-configured");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CONSENT_TIMEOUT_MS);
  try {
    const response = await fetch(apiUrl("/api/consent-language"), {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });
    const body = await readEnvelope<{ consentLanguage?: string }>(response);
    const text = body?.data?.consentLanguage;
    if (!response.ok || !body?.status || typeof text !== "string" || !text.trim()) {
      throw new Error("consent-unavailable");
    }
    return text;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * POST /api/leads. Never throws: every outcome is mapped to a LeadSubmissionResult.
 * The payload contains SSN and bank details, so it is sent only in the request body
 * and never logged.
 */
export async function submitLead(payload: LoanApplicationPayload): Promise<LeadSubmissionResult> {
  if (!isApiConfigured) return { kind: "notConfigured" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetch(apiUrl("/api/leads"), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch {
    // Timed out or the connection dropped: we cannot know whether the lead reached Freshway.
    return { kind: "uncertain" };
  } finally {
    clearTimeout(timer);
  }

  const requestId = response.headers.get("X-Request-Id") ?? undefined;

  switch (response.status) {
    case 200: {
      const body = await readEnvelope<LeadDecisionData>(response);
      if (!body) return { kind: "uncertain", requestId };
      const data = body.data ?? {};
      if (body.status === true && data.status === "accepted") {
        return { kind: "accepted", leadId: data.leadId, redirectUrl: data.redirectUrl, requestId };
      }
      if (data.status === "duplicate") return { kind: "duplicate", leadId: data.leadId, requestId };
      // "declined", or any unrecognised status: Freshway says to treat it as not accepted.
      return { kind: "declined", leadId: data.leadId, requestId };
    }
    case 400: {
      const body = await readEnvelope<LeadValidationData>(response);
      return {
        kind: "invalid",
        errors: Array.isArray(body?.data?.errors) ? body.data.errors : [],
        message: body?.message ?? "",
        requestId,
      };
    }
    case 403: {
      // Our backend answers 403 only when the visitor's IP is outside the US or is a VPN,
      // proxy, Tor exit or data center. Freshway's own 401/403 reach us as 502.
      const body = await readEnvelope<LeadIpRejectionData>(response);
      const reason = body?.data?.reason;
      return {
        kind: "ipNotAllowed",
        reason: reason === "nonUsIp" || reason === "nonResidentialIp" ? reason : undefined,
        requestId,
      };
    }
    case 429:
      return { kind: "rateLimited", requestId };
    case 504:
      return { kind: "uncertain", requestId };
    default:
      // 502 (backend configuration), 503 (Freshway busy/down) and anything unexpected.
      return { kind: "unavailable", httpStatus: response.status, requestId };
  }
}

/** Only follow redirect URLs that are real web addresses. */
export function safeRedirectUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}
