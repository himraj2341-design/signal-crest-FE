import type { LoanApplicationPayload, LoanFormData, YesNo } from "@/types/loan";
import { digitsOnly, parseAmount, usDateToIso } from "@/lib/validation";

const opt = (v: string) => (v.trim() ? v.trim() : undefined);
const yes = (v: YesNo) => v === "yes";
const phone = (v: string) => {
  const d = digitsOnly(v);
  return d.length === 11 && d.startsWith("1") ? d.slice(1) : d;
};

/**
 * Converts validated form state into the typed payload our backend will receive.
 * Call only after `validateAll` returns no errors.
 *
 * Formats follow the Freshway spec: phones as 10 digits, SSN and bank numbers as digits,
 * dates as YYYY-MM-DD, amounts and counts as JSON numbers, yes/no as booleans.
 */
export function toLoanApplicationPayload(data: LoanFormData): LoanApplicationPayload {
  const { personal: p, address: a, loan: l, employment: e, banking: b, consent: c } = data;
  if (!c.consent) throw new Error("Consent was not given.");

  return {
    firstName: p.firstName.trim(),
    lastName: p.lastName.trim(),
    email: p.email.trim().toLowerCase(),
    phone: phone(p.phone),
    ssn: digitsOnly(p.ssn),
    dateOfBirth: usDateToIso(p.dateOfBirth),
    gender: p.gender as LoanApplicationPayload["gender"],
    driversLicense: p.driversLicense.trim().toUpperCase(),
    driversLicenseState: p.driversLicenseState,
    isMilitary: yes(p.isMilitary),
    bestTimeToCall: opt(p.bestTimeToCall),

    address1: a.address1.trim(),
    city: a.city.trim(),
    state: a.state,
    postalCode: a.postalCode.trim(),
    residenceType: a.residenceType as LoanApplicationPayload["residenceType"],
    monthsAtResidence: Number(a.monthsAtResidence),

    loanAmount: parseAmount(l.loanAmount),
    loanPurpose: l.loanPurpose as LoanApplicationPayload["loanPurpose"],
    creditRating: l.creditRating as LoanApplicationPayload["creditRating"],
    ownVehicle: yes(l.ownVehicle),

    employerName: e.employerName.trim(),
    employmentPosition: e.employmentPosition.trim(),
    monthsEmployed: Number(e.monthsEmployed),
    workPhone: phone(e.workPhone),
    incomeSource: e.incomeSource as LoanApplicationPayload["incomeSource"],
    monthlyNetIncome: parseAmount(e.monthlyNetIncome),
    payFrequency: e.payFrequency as LoanApplicationPayload["payFrequency"],
    payDate1: e.payDate1,
    payDate2: e.payDate2,

    bankName: b.bankName.trim(),
    bankAccount: digitsOnly(b.bankAccount),
    routingNumber: digitsOnly(b.routingNumber),
    accountType: b.accountType as LoanApplicationPayload["accountType"],
    directDeposit: yes(b.directDeposit),
    monthsAtBank: Number(b.monthsAtBank),

    consent: true,
    trustedFormCertificateUrl: opt(c.trustedFormCertificateUrl),
    landingPageUrl: c.landingPageUrl,
  };
}

/** Masks all but the last four digits, for the review screen. */
export function maskTail(value: string, visible = 4) {
  const d = digitsOnly(value);
  if (!d) return "—";
  return `${"•".repeat(Math.max(0, d.length - visible))}${d.slice(-visible)}`;
}
