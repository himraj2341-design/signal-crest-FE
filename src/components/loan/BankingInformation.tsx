"use client";

import { Lock } from "lucide-react";
import type { StepProps } from "@/types/loan";
import { TextField } from "@/components/ui/form/TextField";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import { FieldGroup } from "@/components/loan/FieldGroup";
import { ACCOUNT_TYPES, YES_NO } from "@/lib/loan/options";

export function BankingInformation({ values: v, errors, update }: StepProps<"banking">) {
  return (
    <div className="space-y-8">
      <div className="flex gap-3 rounded-[12px] bg-lavender-100 p-4 text-sm leading-relaxed text-plum-900">
        <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-plum-700" />
        <p>
          If a lender approves your request, this is the account funds would be deposited into. Account and routing
          numbers are hidden as you type and are never added to the page address or saved in your browser.
        </p>
      </div>

      <FieldGroup title="Your bank account">
        <TextField id="bankName" label="Bank name" autoComplete="off" maxLength={50} value={v.bankName} onChange={(x) => update("bankName", x)} error={errors.bankName} required className="sm:col-span-2" />
        <TextField id="routingNumber" label="Routing number" sensitive inputMode="numeric" maxLength={9} placeholder="9 digits" value={v.routingNumber} onChange={(x) => update("routingNumber", x.replace(/\D/g, ""))} error={errors.routingNumber} required />
        <TextField id="bankAccount" label="Account number" sensitive inputMode="numeric" maxLength={17} placeholder="4–17 digits" value={v.bankAccount} onChange={(x) => update("bankAccount", x.replace(/\D/g, ""))} error={errors.bankAccount} required />
        <ChoiceGroup id="accountType" label="Account type" options={ACCOUNT_TYPES} value={v.accountType} onChange={(x) => update("accountType", x as typeof v.accountType)} error={errors.accountType} required />
        <ChoiceGroup id="directDeposit" label="Is your income direct deposited?" options={YES_NO} value={v.directDeposit} onChange={(x) => update("directDeposit", x as typeof v.directDeposit)} error={errors.directDeposit} required />
        <TextField id="monthsAtBank" label="Months with this bank" type="number" inputMode="numeric" min="1" max="1000" value={v.monthsAtBank} onChange={(x) => update("monthsAtBank", x)} error={errors.monthsAtBank} required />
      </FieldGroup>
    </div>
  );
}
