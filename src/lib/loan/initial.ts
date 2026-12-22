import type { LoanFormData } from "@/types/loan";

export const INITIAL_LOAN_FORM: LoanFormData = {
  personal: {
    firstName: "", lastName: "", email: "", phone: "", ssn: "",
    dateOfBirth: "", gender: "", driversLicense: "", driversLicenseState: "", isMilitary: "", bestTimeToCall: "",
  },
  address: { address1: "", city: "", state: "", postalCode: "", residenceType: "", monthsAtResidence: "" },
  loan: { loanAmount: "", loanPurpose: "", creditRating: "", ownVehicle: "" },
  employment: {
    employerName: "", employmentPosition: "", monthsEmployed: "", workPhone: "",
    incomeSource: "", monthlyNetIncome: "", payFrequency: "", payDate1: "", payDate2: "",
  },
  banking: { bankName: "", bankAccount: "", routingNumber: "", accountType: "", directDeposit: "", monthsAtBank: "" },
  consent: {
    consent: false, trustedFormCertificateUrl: "", landingPageUrl: "",
  },
};
