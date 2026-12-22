"use client";

import type { ReactNode } from "react";
import { FieldShell } from "./FieldShell";
import type { Option } from "./SelectField";

type ChoiceGroupProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly Option[];
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  className?: string;
};

/** Segmented radio buttons for short option sets (yes/no, own/rent…). */
export function ChoiceGroup({ id, label, value, onChange, options, error, hint, required, className }: ChoiceGroupProps) {
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className} asFieldset>
      <div id={id} tabIndex={-1} className="flex flex-wrap gap-2 outline-none">
        {options.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              className={`relative inline-flex min-w-[88px] cursor-pointer items-center justify-center rounded-[10px] border px-4 py-2.5 text-sm font-semibold transition-[background-color,border-color,color] duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-marigold-600 ${
                checked
                  ? "border-plum-900 bg-plum-900 text-white"
                  : error
                    ? "border-danger bg-danger-50/40 text-ink-2 hover:border-plum-500"
                    : "border-line-strong bg-white text-ink-2 hover:border-plum-500"
              }`}
            >
              <input
                type="radio"
                name={id}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                required={required}
                className="sr-only"
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </FieldShell>
  );
}
