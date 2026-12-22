"use client";

import type { StepProps } from "@/types/loan";
import { TextField } from "@/components/ui/form/TextField";
import { SelectField } from "@/components/ui/form/SelectField";
import { ChoiceGroup } from "@/components/ui/form/ChoiceGroup";
import { FieldGroup } from "@/components/loan/FieldGroup";
import { BEST_TIME_TO_CALL, GENDERS, US_STATES, YES_NO } from "@/lib/loan/options";
import { formatUsPhone } from "@/lib/validation";
import { useToday } from "@/lib/useToday";

export function PersonalInformation({ values: v, errors, update }: StepProps<"personal">) {
  const today = useToday();
  return (
    <div className="space-y-8">
      <FieldGroup title="Your name">
        <TextField id="firstName" label="First name" autoComplete="given-name" maxLength={50} value={v.firstName} onChange={(x) => update("firstName", x)} error={errors.firstName} required />
        <TextField id="middleName" label="Middle name" autoComplete="additional-name" maxLength={50} value={v.middleName} onChange={(x) => update("middleName", x)} error={errors.middleName} />
        <TextField id="lastName" label="Last name" autoComplete="family-name" maxLength={50} value={v.lastName} onChange={(x) => update("lastName", x)} error={errors.lastName} required className="sm:col-span-2" />
      </FieldGroup>

      <FieldGroup title="Contact details">
        <TextField id="email" label="Email address" type="email" inputMode="email" autoComplete="email" maxLength={254} value={v.email} onChange={(x) => update("email", x)} error={errors.email} required className="sm:col-span-2" />
        <TextField id="phone" label="Mobile phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(555) 555-5555" value={v.phone} onChange={(x) => update("phone", formatUsPhone(x))} error={errors.phone} required />
        <TextField id="homePhone" label="Home phone" type="tel" inputMode="tel" placeholder="(555) 555-5555" value={v.homePhone} onChange={(x) => update("homePhone", formatUsPhone(x))} error={errors.homePhone} />
        <SelectField id="bestTimeToCall" label="Best time to call" options={BEST_TIME_TO_CALL} value={v.bestTimeToCall} onChange={(x) => update("bestTimeToCall", x)} error={errors.bestTimeToCall} />
      </FieldGroup>

      <FieldGroup title="Identity" note="Lenders use these details to verify your identity. Sensitive numbers are hidden as you type.">
        <TextField id="ssn" label="Social Security number" sensitive inputMode="numeric" maxLength={11} placeholder="9 digits" value={v.ssn} onChange={(x) => update("ssn", x.replace(/[^\d-]/g, ""))} error={errors.ssn} required />
        <TextField id="dateOfBirth" label="Date of birth" type="date" autoComplete="bday" max={today} value={v.dateOfBirth} onChange={(x) => update("dateOfBirth", x)} error={errors.dateOfBirth} hint="You must be 18 or older." required />
        <TextField id="driversLicense" label="Driver's license or state ID" autoComplete="off" maxLength={20} value={v.driversLicense} onChange={(x) => update("driversLicense", x)} error={errors.driversLicense} required />
        <SelectField id="driversLicenseState" label="Issuing state" options={US_STATES} value={v.driversLicenseState} onChange={(x) => update("driversLicenseState", x)} error={errors.driversLicenseState} required />
        <ChoiceGroup id="gender" label="Gender" options={GENDERS} value={v.gender} onChange={(x) => update("gender", x as typeof v.gender)} error={errors.gender} required />
        <ChoiceGroup id="isMilitary" label="Are you on active duty in the military?" options={YES_NO} value={v.isMilitary} onChange={(x) => update("isMilitary", x as typeof v.isMilitary)} error={errors.isMilitary} required />
      </FieldGroup>
    </div>
  );
}
