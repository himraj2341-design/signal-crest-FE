"use client";

import type { StepProps } from "@/types/loan";
import { TextField } from "@/components/ui/form/TextField";
import { SelectField } from "@/components/ui/form/SelectField";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import { FieldGroup } from "@/components/loan/FieldGroup";
import { CREDIT_RATINGS, LOAN_AMOUNT, LOAN_PURPOSES, YES_NO } from "@/lib/loan/options";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export function LoanInformation({ values: v, errors, update }: StepProps<"loan">) {
  return (
    <div className="space-y-8">
      <FieldGroup title="Your request">
        <TextField
          id="loanAmount"
          label="Loan amount"
          inputMode="numeric"
          prefix="$"
          placeholder="2,500"
          value={v.loanAmount}
          onChange={(x) => update("loanAmount", x.replace(/[^\d,]/g, ""))}
          error={errors.loanAmount}
          hint={`Between ${money(LOAN_AMOUNT.min)} and ${money(LOAN_AMOUNT.max)}.`}
          required
        />
        <SelectField id="loanPurpose" label="Loan purpose" options={LOAN_PURPOSES} value={v.loanPurpose} onChange={(x) => update("loanPurpose", x as typeof v.loanPurpose)} error={errors.loanPurpose} required />
      </FieldGroup>

      <FieldGroup title="Your credit">
        <SelectField id="creditRating" label="Estimated credit rating" options={CREDIT_RATINGS} value={v.creditRating} onChange={(x) => update("creditRating", x as typeof v.creditRating)} error={errors.creditRating} hint="Your best estimate is fine." required />
        <TextField id="debtAmount" label="Total unsecured debt" inputMode="numeric" prefix="$" placeholder="0" value={v.debtAmount} onChange={(x) => update("debtAmount", x.replace(/[^\d,]/g, ""))} error={errors.debtAmount} hint="Credit cards, medical bills and other unsecured balances." />
        <ChoiceGroup id="ownVehicle" label="Do you own a vehicle?" options={YES_NO} value={v.ownVehicle} onChange={(x) => update("ownVehicle", x as typeof v.ownVehicle)} error={errors.ownVehicle} required />
        <ChoiceGroup id="hasCosigner" label="Do you have a co-signer?" options={YES_NO} value={v.hasCosigner} onChange={(x) => update("hasCosigner", x as typeof v.hasCosigner)} error={errors.hasCosigner} />
      </FieldGroup>
    </div>
  );
}
