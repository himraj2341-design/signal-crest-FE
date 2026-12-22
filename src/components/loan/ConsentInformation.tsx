"use client";

import type { StepProps } from "@/types/loan";
import { CheckboxField } from "@/components/ui/form/CheckboxField";

const OPT_INS = [
  { key: "debtOptIn", label: "I'd like to hear about debt relief options." },
  { key: "creditScoreOptIn", label: "I'd like to receive information about checking my credit score." },
  { key: "creditRepairOptIn", label: "I'd like to receive information about credit repair services." },
  { key: "creditReportOptIn", label: "I'd like to receive information about my credit report." },
] as const;

/**
 * Step 6: optional offers only. The required consent to be contacted is given on the
 * review screen, right next to the Submit button, as the backend requires.
 */
export function ConsentInformation({ values: v, update }: StepProps<"consent">) {
  return (
    <section>
      <h3 className="sr-only">Additional offers</h3>
      <div className="space-y-4">
        {OPT_INS.map((item) => (
          <CheckboxField key={item.key} id={item.key} checked={v[item.key]} onChange={(checked) => update(item.key, checked)}>
            {item.label}
          </CheckboxField>
        ))}
      </div>
    </section>
  );
}
