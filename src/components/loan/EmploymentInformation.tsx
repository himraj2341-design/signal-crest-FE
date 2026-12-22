"use client";

import type { StepProps } from "@/types/loan";
import { TextField } from "@/components/ui/form/TextField";
import { SelectField } from "@/components/ui/form/SelectField";
import { FieldGroup } from "@/components/loan/FieldGroup";
import { INCOME_SOURCES, PAY_FREQUENCIES, US_STATES } from "@/lib/loan/options";
import { formatUsPhone } from "@/lib/validation";
import { useToday } from "@/lib/useToday";

export function EmploymentInformation({ values: v, errors, update }: StepProps<"employment">) {
  const today = useToday();
  return (
    <div className="space-y-8">
      <FieldGroup title="Income">
        <SelectField id="incomeSource" label="Main source of income" options={INCOME_SOURCES} value={v.incomeSource} onChange={(x) => update("incomeSource", x as typeof v.incomeSource)} error={errors.incomeSource} required />
        <TextField id="monthlyNetIncome" label="Monthly take-home income" inputMode="decimal" prefix="$" placeholder="3,200" value={v.monthlyNetIncome} onChange={(x) => update("monthlyNetIncome", x.replace(/[^\d.,]/g, ""))} error={errors.monthlyNetIncome} hint="After taxes and deductions." required />
        <SelectField id="payFrequency" label="How often are you paid?" options={PAY_FREQUENCIES} value={v.payFrequency} onChange={(x) => update("payFrequency", x as typeof v.payFrequency)} error={errors.payFrequency} required className="sm:col-span-2" />
        <TextField id="payDate1" label="Next pay date" type="date" min={today} value={v.payDate1} onChange={(x) => update("payDate1", x)} error={errors.payDate1} required />
        <TextField id="payDate2" label="Following pay date" type="date" min={v.payDate1 || today} value={v.payDate2} onChange={(x) => update("payDate2", x)} error={errors.payDate2} required />
      </FieldGroup>

      <FieldGroup title="Employer" note="If you receive benefits or a pension, enter the paying organization.">
        <TextField id="employerName" label="Employer name" autoComplete="organization" maxLength={100} value={v.employerName} onChange={(x) => update("employerName", x)} error={errors.employerName} required />
        <TextField id="employmentPosition" label="Position or job title" autoComplete="organization-title" maxLength={50} value={v.employmentPosition} onChange={(x) => update("employmentPosition", x)} error={errors.employmentPosition} required />
        <TextField id="monthsEmployed" label="Months with this employer" type="number" inputMode="numeric" min="1" max="1000" value={v.monthsEmployed} onChange={(x) => update("monthsEmployed", x)} error={errors.monthsEmployed} required />
        <TextField id="employmentHireDate" label="Hire date" type="date" max={today} value={v.employmentHireDate} onChange={(x) => update("employmentHireDate", x)} error={errors.employmentHireDate} />
        <TextField id="workPhone" label="Work phone" type="tel" inputMode="tel" placeholder="(555) 555-5555" value={v.workPhone} onChange={(x) => update("workPhone", formatUsPhone(x))} error={errors.workPhone} required />
        <TextField id="workPhoneExtension" label="Extension" inputMode="numeric" maxLength={10} value={v.workPhoneExtension} onChange={(x) => update("workPhoneExtension", x.replace(/\D/g, ""))} error={errors.workPhoneExtension} />
      </FieldGroup>

      <FieldGroup title="Employer address" note="Optional, but it can help lenders verify employment.">
        <TextField id="employerAddress" label="Street address" maxLength={100} value={v.employerAddress} onChange={(x) => update("employerAddress", x)} error={errors.employerAddress} className="sm:col-span-2" />
        <TextField id="employerCity" label="City" maxLength={50} value={v.employerCity} onChange={(x) => update("employerCity", x)} error={errors.employerCity} className="sm:col-span-2" />
        <SelectField id="employerState" label="State" options={US_STATES} value={v.employerState} onChange={(x) => update("employerState", x)} error={errors.employerState} />
        <TextField id="employerPostalCode" label="ZIP code" inputMode="numeric" maxLength={5} value={v.employerPostalCode} onChange={(x) => update("employerPostalCode", x.replace(/\D/g, ""))} error={errors.employerPostalCode} />
      </FieldGroup>
    </div>
  );
}
