import type { SectionKey } from "@/types/loan";

export interface StepDefinition {
  key: SectionKey;
  title: string;
  short: string;
  description: string;
}

export const STEPS: StepDefinition[] = [
  { key: "personal", title: "Personal Information", short: "Personal", description: "Tell us who you are and how lenders can reach you." },
  { key: "address", title: "Address Information", short: "Address", description: "Your current home address and how long you have lived there." },
  { key: "loan", title: "Loan Information", short: "Loan", description: "How much you would like to borrow and what it is for." },
  { key: "employment", title: "Employment and Income", short: "Income", description: "Your employer, income and upcoming pay dates." },
  { key: "banking", title: "Banking Information", short: "Banking", description: "The account where funds would be deposited if you are approved." },
  { key: "consent", title: "Additional Offers", short: "Offers", description: "Optional offers you may be interested in. Your loan request is not affected by these choices." },
];

export const REVIEW_STEP = STEPS.length;
