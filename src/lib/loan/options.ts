/**
 * Select / radio options. `value` strings are the exact values the Freshway Media API
 * accepts (as supplied in the project brief) — change labels freely, never values.
 */

export const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
] as const;

export const RESIDENCE_TYPES = [
  { value: "own", label: "Own" },
  { value: "rent", label: "Rent" },
] as const;

export const LOAN_PURPOSES = [
  { value: "debtConsolidation", label: "Debt consolidation" },
  { value: "creditCardConsolidation", label: "Credit card consolidation" },
  { value: "homeImprovement", label: "Home improvement" },
  { value: "autoPurchase", label: "Auto purchase" },
  { value: "autoRepair", label: "Auto repair" },
  { value: "medical", label: "Medical expenses" },
  { value: "emergency", label: "Emergency expenses" },
  { value: "other", label: "Other" },
] as const;

export const CREDIT_RATINGS = [
  { value: "excellent", label: "Excellent" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "poor", label: "Poor" },
] as const;

export const INCOME_SOURCES = [
  { value: "fullTime", label: "Full-time employment" },
  { value: "partTime", label: "Part-time employment" },
  { value: "selfEmployed", label: "Self-employed" },
  { value: "benefits", label: "Benefits" },
  { value: "pension", label: "Pension" },
  { value: "socialSecurity", label: "Social Security" },
  { value: "unemployed", label: "Unemployed" },
  { value: "other", label: "Other" },
] as const;

export const PAY_FREQUENCIES = [
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Every two weeks" },
  { value: "twiceMonthly", label: "Twice a month" },
  { value: "monthly", label: "Monthly" },
] as const;

export const ACCOUNT_TYPES = [
  { value: "checking", label: "Checking" },
  { value: "savings", label: "Savings" },
] as const;

export const YES_NO = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
] as const;

/** Allowed `bestTimeToCall` values, per the Freshway personal-loan spec v1.0. */
export const BEST_TIME_TO_CALL = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
  { value: "anytime", label: "Any time" },
] as const;

export const LOAN_AMOUNT = { min: 100, max: 50_000 } as const;

export const US_STATES = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
  ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["DC", "District of Columbia"],
  ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"],
  ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"],
  ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"],
  ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"],
  ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"],
  ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"],
  ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"],
  ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"],
  ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
].map(([value, label]) => ({ value, label }));

export const labelFor = (options: readonly { value: string; label: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;
