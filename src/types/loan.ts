/**
 * Loan application types.
 *
 * Field names match the Freshway Media field list exactly, so a future backend can map
 * the form to the API with as little translation as possible. Form state is kept as
 * strings (what inputs produce); `LoanApplicationPayload` holds the typed values.
 */

import {
  ACCOUNT_TYPES,
  CREDIT_RATINGS,
  GENDERS,
  INCOME_SOURCES,
  LOAN_PURPOSES,
  PAY_FREQUENCIES,
  RESIDENCE_TYPES,
} from "@/lib/loan/options";

type ValueOf<T extends readonly { value: string }[]> = T[number]["value"];

export type Gender = ValueOf<typeof GENDERS>;
export type ResidenceType = ValueOf<typeof RESIDENCE_TYPES>;
export type LoanPurpose = ValueOf<typeof LOAN_PURPOSES>;
export type CreditRating = ValueOf<typeof CREDIT_RATINGS>;
export type IncomeSource = ValueOf<typeof INCOME_SOURCES>;
export type PayFrequency = ValueOf<typeof PAY_FREQUENCIES>;
export type AccountType = ValueOf<typeof ACCOUNT_TYPES>;

/** Unanswered radio groups are "". */
export type YesNo = "" | "yes" | "no";
type Choice<T extends string> = T | "";

// ── Step 1 ───────────────────────────────────────────────
export interface PersonalInformation {
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  phone: string;
  homePhone: string;
  ssn: string;
  dateOfBirth: string; // YYYY-MM-DD
  gender: Choice<Gender>;
  driversLicense: string;
  driversLicenseState: string;
  isMilitary: YesNo;
  bestTimeToCall: string;
}

// ── Step 2 ───────────────────────────────────────────────
export interface AddressInformation {
  address1: string;
  address2: string;
  city: string;
  state: string;
  postalCode: string;
  residenceType: Choice<ResidenceType>;
  monthsAtResidence: string;
}

// ── Step 3 ───────────────────────────────────────────────
export interface LoanInformation {
  loanAmount: string;
  loanPurpose: Choice<LoanPurpose>;
  creditRating: Choice<CreditRating>;
  debtAmount: string;
  ownVehicle: YesNo;
  hasCosigner: YesNo;
}

// ── Step 4 ───────────────────────────────────────────────
export interface EmploymentInformation {
  employerName: string;
  employmentPosition: string;
  monthsEmployed: string;
  employmentHireDate: string;
  workPhone: string;
  workPhoneExtension: string;
  employerAddress: string;
  employerCity: string;
  employerState: string;
  employerPostalCode: string;
  incomeSource: Choice<IncomeSource>;
  monthlyNetIncome: string;
  payFrequency: Choice<PayFrequency>;
  payDate1: string;
  payDate2: string;
}

// ── Step 5 ───────────────────────────────────────────────
export interface BankingInformation {
  bankName: string;
  bankAccount: string;
  routingNumber: string;
  accountType: Choice<AccountType>;
  directDeposit: YesNo;
  monthsAtBank: string;
}

// ── Step 6 ───────────────────────────────────────────────
export interface ConsentInformation {
  debtOptIn: boolean;
  creditScoreOptIn: boolean;
  creditRepairOptIn: boolean;
  creditReportOptIn: boolean;
  /**
   * Only ever set by the consumer ticking the consent box on the review screen, next to
   * the backend's consent text. consentLanguage, consentAt, ipAddress and userAgent are
   * set by the backend (signal-crest-be), so the form does not hold them.
   */
  consent: boolean;
  /** Filled by the TrustedForm script once configured. Never fabricated. */
  trustedFormCertificateUrl: string;
  landingPageUrl: string;
}

export interface LoanFormData {
  personal: PersonalInformation;
  address: AddressInformation;
  loan: LoanInformation;
  employment: EmploymentInformation;
  banking: BankingInformation;
  consent: ConsentInformation;
}

export type SectionKey = keyof LoanFormData;
export type FieldName = {
  [S in SectionKey]: keyof LoanFormData[S];
}[SectionKey];

export type FieldErrors = Partial<Record<FieldName, string>>;

/** Props every step component receives. */
export interface StepProps<S extends SectionKey> {
  values: LoanFormData[S];
  errors: FieldErrors;
  update: <K extends keyof LoanFormData[S]>(field: K, value: LoanFormData[S][K]) => void;
}

/**
 * Body of POST /api/leads on signal-crest-be: Freshway's field names, real JSON numbers and
 * booleans, dates as YYYY-MM-DD. The backend sets campaignName, submittedAt, consentAt,
 * consentLanguage, ipAddress and userAgent itself, so they are not sent from the browser.
 */
export interface LoanApplicationPayload {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone: string;
  homePhone?: string;
  ssn: string;
  dateOfBirth: string;
  gender: Gender;
  driversLicense: string;
  driversLicenseState: string;
  isMilitary: boolean;
  bestTimeToCall?: string;

  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  residenceType: ResidenceType;
  monthsAtResidence: number;

  loanAmount: number;
  loanPurpose: LoanPurpose;
  creditRating: CreditRating;
  debtAmount?: number;
  ownVehicle: boolean;
  hasCosigner?: boolean;

  employerName: string;
  employmentPosition: string;
  monthsEmployed: number;
  employmentHireDate?: string;
  workPhone: string;
  workPhoneExtension?: string;
  employerAddress?: string;
  employerCity?: string;
  employerState?: string;
  employerPostalCode?: string;
  incomeSource: IncomeSource;
  monthlyNetIncome: number;
  payFrequency: PayFrequency;
  payDate1: string;
  payDate2: string;

  bankName: string;
  bankAccount: string;
  routingNumber: string;
  accountType: AccountType;
  directDeposit: boolean;
  monthsAtBank: number;

  debtOptIn?: boolean;
  creditScoreOptIn?: boolean;
  creditRepairOptIn?: boolean;
  creditReportOptIn?: boolean;
  consent: true;
  trustedFormCertificateUrl?: string;
  landingPageUrl: string;
}

/**
 * Pre-submission acknowledgment (Privacy Policy / Terms / transmission to Freshway Media).
 * Kept separate from the API `consent` fields above and NOT part of LoanApplicationPayload,
 * so no Freshway parameter changes. It is not marketing (TCPA) consent.
 * TODO(backend): decide with counsel where this record is kept.
 */
export interface SubmissionAcknowledgment {
  accepted: boolean;
  /** Exact text shown next to the checkbox when it was accepted. */
  text: string;
  /** ISO timestamp of the moment the user ticked the box. */
  acceptedAt: string;
}
