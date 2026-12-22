"use client";

import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { describedBy, errorId } from "./FieldShell";
import { AlertCircle } from "lucide-react";

type CheckboxFieldProps = {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  required?: boolean;
  error?: string;
  className?: string;
};

export function CheckboxField({ id, checked, onChange, children, required, error, className = "" }: CheckboxFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="group flex cursor-pointer items-start gap-3">
        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input
            id={id}
            name={id}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            required={required}
            aria-required={required || undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(id, undefined, error)}
            className={`peer size-5 cursor-pointer appearance-none rounded-[6px] border bg-white transition-colors checked:border-plum-900 checked:bg-plum-900 ${
              error ? "border-danger" : "border-line-strong group-hover:border-plum-500"
            }`}
          />
          <Check aria-hidden="true" className="pointer-events-none absolute size-3.5 text-marigold opacity-0 peer-checked:opacity-100" strokeWidth={3} />
        </span>
        <span className="text-[0.92rem] leading-relaxed text-ink-2">{children}</span>
      </label>
      {error ? (
        <p id={errorId(id)} className="mt-2 ml-8 flex items-start gap-1.5 text-[0.8rem] font-medium text-danger">
          <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
