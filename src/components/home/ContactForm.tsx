"use client";

import { useState, type FormEvent } from "react";
import { Info } from "lucide-react";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { TextField } from "@/components/ui/form/TextField";
import { TextAreaField } from "@/components/ui/form/TextAreaField";
import { isValidEmail } from "@/lib/validation";
import Link from "next/link";
import { LEGAL_ROUTES } from "@/lib/legal";

/** Shape of a business inquiry — ready to POST to an API route once one exists. */
export interface ContactInquiry {
  name: string;
  email: string;
  company: string;
  message: string;
}

type Errors = Partial<Record<keyof ContactInquiry, string>>;

const EMPTY: ContactInquiry = { name: "", email: "", company: "", message: "" };

function validate(values: ContactInquiry): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!isValidEmail(values.email)) errors.email = "Enter a valid email address, like name@company.com.";
  if (!values.company.trim()) errors.company = "Please enter your company name.";
  if (values.message.trim().length < 20) errors.message = "Please tell us a little more (at least 20 characters).";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactInquiry>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof ContactInquiry) => (value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    // TODO(backend): POST `values` to an API route (e.g. /api/contact) and handle the response.
    setSubmitted(true);
  };

  return (
    <form onSubmit={onSubmit} noValidate method="post" className="rounded-[18px] border border-line bg-surface p-6 shadow-float sm:p-9" aria-labelledby="contact-form-title">
      <h3 id="contact-form-title" className="font-serif text-2xl text-plum-950">
        Business inquiry
      </h3>
      <p className="mt-1.5 text-sm text-muted">All fields are required.</p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <TextField id="contact-name" label="Name" autoComplete="name" value={values.name} onChange={update("name")} error={errors.name} required />
        <TextField id="contact-email" label="Work email" type="email" autoComplete="email" value={values.email} onChange={update("email")} error={errors.email} required />
        <TextField id="contact-company" label="Company" autoComplete="organization" value={values.company} onChange={update("company")} error={errors.company} required className="sm:col-span-2" />
        <TextAreaField id="contact-message" label="Message" value={values.message} onChange={update("message")} error={errors.message} required className="sm:col-span-2" placeholder="What are you looking to achieve?" />
      </div>

      <button type="submit" className={buttonClasses("plum", "mt-7 w-full sm:w-auto")}>
        Send Inquiry
        <ButtonArrow />
      </button>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Learn how we handle the information you send us in our{" "}
        <Link href={LEGAL_ROUTES.privacy} target="_blank" rel="noopener" className="font-semibold text-plum-800 underline decoration-marigold underline-offset-2">
          Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
        </Link>
        .
      </p>

      {submitted ? (
        <div role="status" className="mt-6 flex gap-3 rounded-[12px] border border-marigold/40 bg-marigold-100/60 p-4 text-sm leading-relaxed text-plum-900">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-marigold-600" />
          <p>
            <strong>Development preview:</strong> your details passed validation, but this form is not connected to a
            backend yet, so nothing has been sent.
          </p>
        </div>
      ) : null}
    </form>
  );
}
