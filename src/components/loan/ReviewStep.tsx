import { PencilLine } from "lucide-react";
import type { LoanFormData } from "@/types/loan";
import { STEPS } from "@/lib/loan/steps";
import { maskTail } from "@/lib/loan/payload";
import {
  ACCOUNT_TYPES,
  BEST_TIME_TO_CALL,
  CREDIT_RATINGS,
  GENDERS,
  INCOME_SOURCES,
  LOAN_PURPOSES,
  PAY_FREQUENCIES,
  RESIDENCE_TYPES,
  US_STATES,
  YES_NO,
  labelFor,
} from "@/lib/loan/options";
import { parseAmount } from "@/lib/validation";

type Row = [label: string, value: string];

const show = (v: string) => (v.trim() ? v.trim() : "—");
const money = (v: string) => (v.trim() ? `$${parseAmount(v).toLocaleString("en-US", { maximumFractionDigits: 2 })}` : "—");
const date = (v: string) => {
  if (!v) return "—";
  const [y, m, d] = v.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};
const pick = (options: readonly { value: string; label: string }[], v: string) => (v ? labelFor(options, v) : "—");
const months = (v: string) => (v ? `${v} month${v === "1" ? "" : "s"}` : "—");

function rowsFor(data: LoanFormData): Row[][] {
  const { personal: p, address: a, loan: l, employment: e, banking: b, consent: c } = data;
  return [
    [
      ["Name", [p.firstName, p.middleName, p.lastName].filter((x) => x.trim()).join(" ")],
      ["Email", show(p.email)],
      ["Mobile phone", show(p.phone)],
      ["Home phone", show(p.homePhone)],
      ["Best time to call", pick(BEST_TIME_TO_CALL, p.bestTimeToCall)],
      ["Social Security number", maskTail(p.ssn)],
      ["Date of birth", date(p.dateOfBirth)],
      ["Gender", pick(GENDERS, p.gender)],
      ["Driver's license", `${show(p.driversLicense)}${p.driversLicenseState ? ` (${p.driversLicenseState})` : ""}`],
      ["Military", pick(YES_NO, p.isMilitary)],
    ],
    [
      ["Address", [a.address1, a.address2].filter((x) => x.trim()).join(", ") || "—"],
      ["City, state, ZIP", `${show(a.city)}, ${a.state ? labelFor(US_STATES, a.state) : "—"} ${a.postalCode}`],
      ["Residence", pick(RESIDENCE_TYPES, a.residenceType)],
      ["Time at address", months(a.monthsAtResidence)],
    ],
    [
      ["Loan amount", money(l.loanAmount)],
      ["Purpose", pick(LOAN_PURPOSES, l.loanPurpose)],
      ["Credit rating", pick(CREDIT_RATINGS, l.creditRating)],
      ["Unsecured debt", money(l.debtAmount)],
      ["Owns a vehicle", pick(YES_NO, l.ownVehicle)],
      ["Co-signer", pick(YES_NO, l.hasCosigner)],
    ],
    [
      ["Income source", pick(INCOME_SOURCES, e.incomeSource)],
      ["Monthly take-home", money(e.monthlyNetIncome)],
      ["Paid", pick(PAY_FREQUENCIES, e.payFrequency)],
      ["Next pay dates", `${date(e.payDate1)} · ${date(e.payDate2)}`],
      ["Employer", show(e.employerName)],
      ["Position", show(e.employmentPosition)],
      ["Time employed", months(e.monthsEmployed)],
      ["Hire date", date(e.employmentHireDate)],
      ["Work phone", `${show(e.workPhone)}${e.workPhoneExtension ? ` ext. ${e.workPhoneExtension}` : ""}`],
      ["Employer address", [e.employerAddress, e.employerCity, e.employerState, e.employerPostalCode].filter((x) => x.trim()).join(", ") || "—"],
    ],
    [
      ["Bank", show(b.bankName)],
      ["Account number", maskTail(b.bankAccount)],
      ["Routing number", maskTail(b.routingNumber)],
      ["Account type", pick(ACCOUNT_TYPES, b.accountType)],
      ["Direct deposit", pick(YES_NO, b.directDeposit)],
      ["Time with bank", months(b.monthsAtBank)],
    ],
    [
      [
        "Additional offers",
        [
          c.debtOptIn && "Debt relief",
          c.creditScoreOptIn && "Credit score",
          c.creditRepairOptIn && "Credit repair",
          c.creditReportOptIn && "Credit report",
        ]
          .filter(Boolean)
          .join(", ") || "None selected",
      ],
    ],
  ];
}

export function ReviewStep({ data, onEdit }: { data: LoanFormData; onEdit: (step: number) => void }) {
  const sections = rowsFor(data);
  return (
    <div className="space-y-5">
      {STEPS.map((step, i) => (
        <section key={step.key} aria-labelledby={`review-${step.key}`} className="rounded-[14px] border border-line bg-paper/60 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h3 id={`review-${step.key}`} className="font-serif text-xl text-plum-950">
              {step.title}
            </h3>
            <button
              type="button"
              onClick={() => onEdit(i)}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-semibold text-plum-700 transition-colors hover:bg-lavender-100 hover:text-plum-950"
            >
              <PencilLine aria-hidden="true" className="size-3.5" />
              Edit<span className="sr-only"> {step.title}</span>
            </button>
          </div>
          <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {sections[i].map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs font-semibold text-muted">{label}</dt>
                <dd className="mt-0.5 text-[0.95rem] break-words text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
