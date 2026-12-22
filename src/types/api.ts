/** Every signal-crest-be response has this envelope. */
export interface ApiEnvelope<T> {
  status: boolean;
  message: string;
  data: T;
}

export interface LeadFieldError {
  field: string;
  code: string;
  message: string;
}

/** `data` of POST /api/leads for 200 responses (accepted / declined / duplicate). */
export interface LeadDecisionData {
  leadId?: string;
  status?: string;
  redirectUrl?: string;
  declineReason?: string;
  declineMessage?: string;
  originalLeadId?: string;
  receivedAt?: string;
  completedAt?: string;
}

/** `data` of POST /api/leads for 400 responses. */
export interface LeadValidationData {
  errors?: LeadFieldError[];
}

/** `data.reason` of a 403 from POST /api/leads. */
export type IpRejectionReason = "nonUsIp" | "nonResidentialIp";

/** `data` of POST /api/leads for 403 responses. */
export interface LeadIpRejectionData {
  reason?: string;
}

/**
 * What the form needs to know after a submission, mapped from the HTTP status and body
 * as documented in the backend README.
 */
export type LeadSubmissionResult =
  | { kind: "accepted"; leadId?: string; redirectUrl?: string; requestId?: string }
  | { kind: "declined"; leadId?: string; requestId?: string }
  | { kind: "duplicate"; leadId?: string; requestId?: string }
  | { kind: "invalid"; errors: LeadFieldError[]; message: string; requestId?: string }
  /** 403: the backend accepts applications only from US consumer connections (no VPN, proxy, Tor or data center). */
  | { kind: "ipNotAllowed"; reason?: IpRejectionReason; requestId?: string }
  | { kind: "rateLimited"; requestId?: string }
  | { kind: "unavailable"; httpStatus: number; requestId?: string }
  /** 504, a lost connection or an unreadable answer: the lead may already have been sold. Never resubmit. */
  | { kind: "uncertain"; requestId?: string }
  | { kind: "notConfigured" };
