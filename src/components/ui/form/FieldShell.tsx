import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

export type FieldShellProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: ReactNode;
  error?: string;
  className?: string;
  /** Render label as <legend> for grouped controls (radios). */
  asFieldset?: boolean;
  children: ReactNode;
};

export const hintId = (id: string) => `${id}-hint`;
export const errorId = (id: string) => `${id}-error`;

export function describedBy(id: string, hint?: ReactNode, error?: string) {
  return [hint ? hintId(id) : null, error ? errorId(id) : null].filter(Boolean).join(" ") || undefined;
}

function LabelText({ label, required }: { label: string; required?: boolean }) {
  return (
    <span className="flex items-baseline justify-between gap-3">
      <span className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="ml-0.5 text-marigold-600">*</span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </span>
      {!required ? <span className="text-xs font-medium text-muted">Optional</span> : null}
    </span>
  );
}

export function FieldShell({ id, label, required, hint, error, className = "", asFieldset, children }: FieldShellProps) {
  const footer = (
    <>
      {hint ? (
        <p id={hintId(id)} className="mt-1.5 text-xs leading-relaxed text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId(id)} className="mt-1.5 flex items-start gap-1.5 text-[0.8rem] font-medium text-danger">
          <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </>
  );

  if (asFieldset) {
    return (
      <fieldset className={`min-w-0 ${className}`} aria-describedby={describedBy(id, hint, error)}>
        <legend className="mb-2 w-full">
          <LabelText label={label} required={required} />
        </legend>
        {children}
        {footer}
      </fieldset>
    );
  }

  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className="mb-2 block">
        <LabelText label={label} required={required} />
      </label>
      {children}
      {footer}
    </div>
  );
}

export const controlClasses = (error?: string) =>
  `block w-full rounded-[10px] border bg-white px-3.5 py-3 text-[0.95rem] text-ink placeholder:text-plum-300 transition-[border-color,box-shadow] duration-200 outline-none focus:border-plum-700 focus:shadow-[0_0_0_4px_rgb(124_93_150/0.15)] disabled:bg-paper ${
    error ? "border-danger bg-danger-50/40 focus:border-danger focus:shadow-[0_0_0_4px_rgb(180_35_24/0.12)]" : "border-line-strong hover:border-plum-300"
  }`;
