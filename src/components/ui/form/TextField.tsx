"use client";

import { useState, type HTMLInputTypeAttribute, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FieldShell, controlClasses, describedBy } from "./FieldShell";

type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  type?: HTMLInputTypeAttribute;
  inputMode?: "text" | "numeric" | "decimal" | "tel" | "email";
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  min?: string;
  max?: string;
  prefix?: string;
  /** Masked like a password, with a show/hide toggle. */
  sensitive?: boolean;
  className?: string;
};

export function TextField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  required,
  type = "text",
  inputMode,
  autoComplete,
  placeholder,
  maxLength,
  min,
  max,
  prefix,
  sensitive,
  className,
}: TextFieldProps) {
  const [visible, setVisible] = useState(false);
  const resolvedType = sensitive ? (visible ? "text" : "password") : type;

  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className="relative">
        {prefix ? (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[0.95rem] font-semibold text-plum-500">
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          name={id}
          type={resolvedType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          inputMode={inputMode}
          autoComplete={sensitive ? "off" : autoComplete}
          placeholder={placeholder}
          maxLength={maxLength}
          min={min}
          max={max}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          spellCheck={sensitive ? false : undefined}
          data-sensitive={sensitive || undefined}
          className={`${controlClasses(error)} ${prefix ? "pl-8" : ""} ${sensitive ? "pr-12 tracking-wide" : ""}`}
        />
        {sensitive ? (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? `Hide ${label}` : `Show ${label}`}
            aria-controls={id}
            className="absolute inset-y-0 right-1 my-1 grid w-10 place-items-center rounded-md text-plum-500 transition-colors hover:bg-lavender-100 hover:text-plum-900"
          >
            {visible ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
          </button>
        ) : null}
      </div>
    </FieldShell>
  );
}
