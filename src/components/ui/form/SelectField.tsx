"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { FieldShell, controlClasses, describedBy } from "./FieldShell";

export type Option<T extends string = string> = { value: T; label: string };

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly Option[];
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
};

export function SelectField({ id, label, value, onChange, options, error, hint, required, placeholder = "Select…", autoComplete, className }: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          autoComplete={autoComplete}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={`${controlClasses(error)} appearance-none pr-10 ${value ? "" : "text-plum-500"}`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-ink">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-plum-500" />
      </div>
    </FieldShell>
  );
}
