import type { FieldErrors, LoanFormData, SectionKey } from "@/types/loan";
import { LOAN_AMOUNT } from "@/lib/loan/options";
import {
  ageOn,
  digitsOnly,
  isValidEmail,
  isValidRoutingNumber,
  isValidSsn,
  isValidUsPhone,
  isValidZip,
  isWholeNumber,
  parseAmount,
  todayIso,
} from "@/lib/validation";

// Freshway: letters, spaces, hyphens and apostrophes, 1–50 characters.
const NAME_RE = /^[A-Za-z][A-Za-z' -]*$/;
const blank = (v: string) => v.trim() === "";

function requireText(errors: FieldErrors, field: string, value: string, label: string) {
  if (blank(value)) (errors as Record<string, string>)[field] = `Please enter ${label}.`;
}

function months(errors: FieldErrors, field: string, value: string, label: string, min = 0, max = 1000) {
  if (blank(value)) (errors as Record<string, string>)[field] = `Please enter ${label}.`;
  else if (!isWholeNumber(value) || Number(value) < min || Number(value) > max)
    (errors as Record<string, string>)[field] = `Enter a whole number of months between ${min} and ${max}.`;
}

/** Adds a "too long" error unless the field already has one. Limits come from the Freshway spec. */
function maxLength(errors: FieldErrors, field: string, value: string, max: number) {
  const e = errors as Record<string, string>;
  if (!e[field] && value.trim().length > max) e[field] = `Use ${max} characters or fewer.`;
}

function choose(errors: FieldErrors, field: string, value: string, label: string) {
  if (!value) (errors as Record<string, string>)[field] = `Please choose ${label}.`;
}

type Validator<S extends SectionKey> = (values: LoanFormData[S], all: LoanFormData) => FieldErrors;

const validators: { [S in SectionKey]: Validator<S> } = {
  personal(v) {
    const e: FieldErrors = {};
    if (blank(v.firstName)) e.firstName = "Please enter your first name.";
    else if (!NAME_RE.test(v.firstName.trim())) e.firstName = "Use letters, spaces, hyphens or apostrophes only.";
    if (v.middleName.trim() && !NAME_RE.test(v.middleName.trim())) e.middleName = "Use letters, spaces, hyphens or apostrophes only.";
    if (blank(v.lastName)) e.lastName = "Please enter your last name.";
    else if (!NAME_RE.test(v.lastName.trim())) e.lastName = "Use letters, spaces, hyphens or apostrophes only.";

    if (blank(v.email)) e.email = "Please enter your email address.";
    else if (!isValidEmail(v.email)) e.email = "Enter a valid email address, like name@example.com.";

    if (blank(v.phone)) e.phone = "Please enter your mobile phone number.";
    else if (!isValidUsPhone(v.phone)) e.phone = "Enter a valid 10-digit US phone number.";
    if (v.homePhone.trim() && !isValidUsPhone(v.homePhone)) e.homePhone = "Enter a valid 10-digit US phone number, or leave this blank.";

    if (blank(v.ssn)) e.ssn = "Please enter your Social Security number.";
    else if (!isValidSsn(v.ssn)) e.ssn = "Enter a valid 9-digit Social Security number.";

    if (!v.dateOfBirth) e.dateOfBirth = "Please enter your date of birth.";
    else if (v.dateOfBirth >= todayIso()) e.dateOfBirth = "Date of birth must be in the past.";
    else if (ageOn(v.dateOfBirth) < 18) e.dateOfBirth = "You must be at least 18 years old to apply.";
    else if (ageOn(v.dateOfBirth) > 110) e.dateOfBirth = "Please check the year of your date of birth.";

    choose(e, "gender", v.gender, "a gender");
    if (blank(v.driversLicense)) e.driversLicense = "Please enter your driver's license or state ID number.";
    else if (!/^[A-Za-z0-9-]{4,20}$/.test(v.driversLicense.trim())) e.driversLicense = "Use 4–20 letters and numbers, with no spaces.";
    choose(e, "driversLicenseState", v.driversLicenseState, "the issuing state");
    choose(e, "isMilitary", v.isMilitary, "an answer");
    maxLength(e, "firstName", v.firstName, 50);
    maxLength(e, "middleName", v.middleName, 50);
    maxLength(e, "lastName", v.lastName, 50);
    maxLength(e, "email", v.email, 254);
    return e;
  },

  address(v) {
    const e: FieldErrors = {};
    requireText(e, "address1", v.address1, "your street address");
    requireText(e, "city", v.city, "your city");
    choose(e, "state", v.state, "your state");
    if (blank(v.postalCode)) e.postalCode = "Please enter your ZIP code.";
    else if (!isValidZip(v.postalCode)) e.postalCode = "Enter a 5-digit ZIP code.";
    choose(e, "residenceType", v.residenceType, "whether you own or rent");
    months(e, "monthsAtResidence", v.monthsAtResidence, "how long you have lived here", 0, 1000);
    maxLength(e, "address1", v.address1, 100);
    maxLength(e, "address2", v.address2, 100);
    maxLength(e, "city", v.city, 50);
    return e;
  },

  loan(v) {
    const e: FieldErrors = {};
    const amount = parseAmount(v.loanAmount);
    if (blank(v.loanAmount)) e.loanAmount = "Please enter the amount you would like to borrow.";
    else if (Number.isNaN(amount) || !Number.isInteger(amount)) e.loanAmount = "Enter a whole dollar amount, like 2500.";
    else if (amount < LOAN_AMOUNT.min || amount > LOAN_AMOUNT.max)
      e.loanAmount = `Loan amount must be between $${LOAN_AMOUNT.min.toLocaleString("en-US")} and $${LOAN_AMOUNT.max.toLocaleString("en-US")}.`;
    choose(e, "loanPurpose", v.loanPurpose, "a loan purpose");
    choose(e, "creditRating", v.creditRating, "your estimated credit rating");
    if (v.debtAmount.trim()) {
      const debt = parseAmount(v.debtAmount);
      if (Number.isNaN(debt) || debt < 0) e.debtAmount = "Enter a dollar amount, like 8000, or leave this blank.";
      else if (debt > 99_999_999) e.debtAmount = "That amount is too large. Please check it.";
    }
    choose(e, "ownVehicle", v.ownVehicle, "an answer");
    return e;
  },

  employment(v) {
    const e: FieldErrors = {};
    requireText(e, "employerName", v.employerName, "your employer or income source");
    requireText(e, "employmentPosition", v.employmentPosition, "your position or job title");
    months(e, "monthsEmployed", v.monthsEmployed, "how long you have been employed", 1, 1000);
    if (v.employmentHireDate && v.employmentHireDate > todayIso()) e.employmentHireDate = "Hire date cannot be in the future.";
    if (blank(v.workPhone)) e.workPhone = "Please enter a work phone number.";
    else if (!isValidUsPhone(v.workPhone)) e.workPhone = "Enter a valid 10-digit US phone number.";
    if (v.workPhoneExtension.trim() && !/^\d{1,10}$/.test(v.workPhoneExtension.trim())) e.workPhoneExtension = "Use up to 10 digits.";
    if (v.employerPostalCode.trim() && !isValidZip(v.employerPostalCode)) e.employerPostalCode = "Enter a 5-digit ZIP code, or leave this blank.";
    choose(e, "incomeSource", v.incomeSource, "your main source of income");

    const income = parseAmount(v.monthlyNetIncome);
    if (blank(v.monthlyNetIncome)) e.monthlyNetIncome = "Please enter your monthly take-home income.";
    else if (Number.isNaN(income)) e.monthlyNetIncome = "Enter a dollar amount, like 3200.";
    else if (income < 1) e.monthlyNetIncome = "Monthly income must be at least $1.";
    else if (income > 999_999) e.monthlyNetIncome = "Monthly income must be $999,999 or less. Enter monthly, not yearly, income.";

    choose(e, "payFrequency", v.payFrequency, "how often you are paid");
    const today = todayIso();
    if (!v.payDate1) e.payDate1 = "Please enter your next pay date.";
    else if (v.payDate1 < today) e.payDate1 = "Next pay date must be today or later.";
    if (!v.payDate2) e.payDate2 = "Please enter the pay date after that.";
    else if (v.payDate1 && v.payDate2 <= v.payDate1) e.payDate2 = "This must be after your next pay date.";
    maxLength(e, "employerName", v.employerName, 100);
    maxLength(e, "employmentPosition", v.employmentPosition, 50);
    maxLength(e, "employerAddress", v.employerAddress, 100);
    maxLength(e, "employerCity", v.employerCity, 50);
    return e;
  },

  banking(v) {
    const e: FieldErrors = {};
    requireText(e, "bankName", v.bankName, "your bank's name");
    if (blank(v.bankAccount)) e.bankAccount = "Please enter your account number.";
    else if (!/^\d{4,17}$/.test(digitsOnly(v.bankAccount)) || /[^\d\s-]/.test(v.bankAccount))
      e.bankAccount = "Account numbers are 4–17 digits.";
    if (blank(v.routingNumber)) e.routingNumber = "Please enter your routing number.";
    else if (!isValidRoutingNumber(v.routingNumber)) e.routingNumber = "Enter a valid 9-digit routing number. You'll find it on a check or in your banking app.";
    choose(e, "accountType", v.accountType, "an account type");
    choose(e, "directDeposit", v.directDeposit, "an answer");
    months(e, "monthsAtBank", v.monthsAtBank, "how long you have had this account", 1, 1000);
    maxLength(e, "bankName", v.bankName, 50);
    return e;
  },

  // Step 6 holds only optional offers. Consent is checked on the review screen, next to Submit.
  consent() {
    return {};
  },
};

export function validateSection<S extends SectionKey>(section: S, data: LoanFormData): FieldErrors {
  return (validators[section] as Validator<S>)(data[section], data);
}

export function validateAll(data: LoanFormData): FieldErrors {
  return (Object.keys(validators) as SectionKey[]).reduce<FieldErrors>(
    (acc, key) => ({ ...acc, ...validateSection(key, data) }),
    {},
  );
}
