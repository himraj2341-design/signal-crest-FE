"use client";

import type { StepProps } from "@/types/loan";
import { TextField } from "@/components/ui/form/TextField";
import { SelectField } from "@/components/ui/form/SelectField";
import { FieldGroup } from "@/components/loan/FieldGroup";
import { INCOME_SOURCES, PAY_FREQUENCIES } from "@/lib/loan/options";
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
        <TextField id="workPhone" label="Work phone" type="tel" inputMode="tel" placeholder="(555) 555-5555" value={v.workPhone} onChange={(x) => update("workPhone", formatUsPhone(x))} error={errors.workPhone} required />
      </FieldGroup>
    </div>
  );
}
