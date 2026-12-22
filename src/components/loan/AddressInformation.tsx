"use client";

import type { StepProps } from "@/types/loan";
import { TextField } from "@/components/ui/form/TextField";
import { SelectField } from "@/components/ui/form/SelectField";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import { FieldGroup } from "@/components/loan/FieldGroup";
import { RESIDENCE_TYPES, US_STATES } from "@/lib/loan/options";

export function AddressInformation({ values: v, errors, update }: StepProps<"address">) {
  return (
    <div className="space-y-8">
      <FieldGroup title="Home address">
        <TextField id="address1" label="Street address" autoComplete="address-line1" maxLength={100} value={v.address1} onChange={(x) => update("address1", x)} error={errors.address1} required className="sm:col-span-2" />
        <TextField id="address2" label="Apartment, suite or unit" autoComplete="address-line2" maxLength={100} value={v.address2} onChange={(x) => update("address2", x)} error={errors.address2} className="sm:col-span-2" />
        <TextField id="city" label="City" autoComplete="address-level2" maxLength={50} value={v.city} onChange={(x) => update("city", x)} error={errors.city} required className="sm:col-span-2" />
        <SelectField id="state" label="State" autoComplete="address-level1" options={US_STATES} value={v.state} onChange={(x) => update("state", x)} error={errors.state} required />
        <TextField id="postalCode" label="ZIP code" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="12345" value={v.postalCode} onChange={(x) => update("postalCode", x.replace(/\D/g, ""))} error={errors.postalCode} required />
      </FieldGroup>

      <FieldGroup title="Residence">
        <ChoiceGroup id="residenceType" label="Do you own or rent?" options={RESIDENCE_TYPES} value={v.residenceType} onChange={(x) => update("residenceType", x as typeof v.residenceType)} error={errors.residenceType} required />
        <TextField id="monthsAtResidence" label="Months at this address" type="number" inputMode="numeric" min="0" max="1000" value={v.monthsAtResidence} onChange={(x) => update("monthsAtResidence", x)} error={errors.monthsAtResidence} hint="For example, 2 years = 24 months." required />
      </FieldGroup>
    </div>
  );
}
