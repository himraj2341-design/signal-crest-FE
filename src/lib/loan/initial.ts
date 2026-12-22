import type { LoanFormData } from "@/types/loan";

export const INITIAL_LOAN_FORM: LoanFormData = {
  personal: {
    firstName: "", middleName: "", lastName: "", email: "", phone: "", homePhone: "", ssn: "",
    dateOfBirth: "", gender: "", driversLicense: "", driversLicenseState: "", isMilitary: "", bestTimeToCall: "",
  },
  address: { address1: "", address2: "", city: "", state: "", postalCode: "", residenceType: "", monthsAtResidence: "" },
  loan: { loanAmount: "", loanPurpose: "", creditRating: "", debtAmount: "", ownVehicle: "", hasCosigner: "" },
  employment: {
    employerName: "", employmentPosition: "", monthsEmployed: "", employmentHireDate: "", workPhone: "",
    workPhoneExtension: "", employerAddress: "", employerCity: "", employerState: "", employerPostalCode: "",
    incomeSource: "", monthlyNetIncome: "", payFrequency: "", payDate1: "", payDate2: "",
  },
  banking: { bankName: "", bankAccount: "", routingNumber: "", accountType: "", directDeposit: "", monthsAtBank: "" },
  consent: {
    debtOptIn: false, creditScoreOptIn: false, creditRepairOptIn: false, creditReportOptIn: false,
    consent: false, trustedFormCertificateUrl: "", landingPageUrl: "",
  },
};
