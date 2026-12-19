"use client";

import Link from "next/link";
import { useRef, useState, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import {
  HEARD_ABOUT_OPTIONS,
  HONEYPOT_FIELD,
  INQUIRY_FIELDS,
  MAX_LENGTH,
  validateInquiry,
  type InquiryContext,
  type InquiryErrors,
  type InquiryField,
  type InquiryResponse,
} from "@/lib/inquiry";

const COPY: Record<
  InquiryContext,
  { submit: string; messageLabel: string; messageRequired: boolean }
> = {
  "free-review": {
    submit: "Request Your Free Review",
    messageLabel: "What would you like us to look at?",
    messageRequired: false,
  },
  contact: {
    submit: "Send Message",
    messageLabel: "How can we help?",
    messageRequired: true,
  },
};

const INPUTS = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", required: false },
  { name: "company", label: "Business name", type: "text", autoComplete: "organization", required: false },
] as const;

const FIX_FIELDS = "Please fix the highlighted fields and try again.";
const NETWORK_ERROR =
  "We could not send your message. Please try again, or use the email address at the bottom of this page.";

function Label({
  htmlFor,
  text,
  required,
}: {
  htmlFor: string;
  text: string;
  required: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="block font-semibold text-ink">
      {text}{" "}
      <span className="text-sm font-normal text-muted">
        {required ? "(required)" : "(optional)"}
      </span>
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm font-semibold text-red-800">
      {message}
    </p>
  );
}

export function LeadForm({ context }: { context: InquiryContext }) {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [alert, setAlert] = useState("");
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const copy = COPY[context];

  // Rendered before focus moves, so the field's error is read with its label.
  function showErrors(form: HTMLFormElement, found: InquiryErrors) {
    flushSync(() => {
      setErrors(found);
      setAlert(FIX_FIELDS);
    });
    const first = INQUIRY_FIELDS.find((field) => found[field]);
    const element = first && form.elements.namedItem(first);
    if (element instanceof HTMLElement) element.focus();
  }

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const result = validateInquiry(values);
    if (!result.valid) {
      showErrors(form, result.errors);
      return;
    }

    setErrors({});
    setAlert("");
    setPending(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = (await response.json()) as InquiryResponse;
      if (body.ok) {
        flushSync(() => setSuccess(body.message));
        successRef.current?.focus();
      } else if (body.errors) {
        showErrors(form, body.errors);
      } else {
        setAlert(body.message);
      }
    } catch {
      setAlert(NETWORK_ERROR);
    } finally {
      setPending(false);
    }
  }

  function clearError(field: InquiryField) {
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  }

  if (success) {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="rounded-2xl border border-l-4 border-line border-l-accent bg-paper p-6 sm:p-8"
      >
        <p className="font-heading text-xl font-bold text-ink">Message sent</p>
        <p className="mt-3 leading-relaxed text-ink">{success}</p>
      </div>
    );
  }

  const controlProps = (field: InquiryField, hintId?: string) => ({
    id: `${context}-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby":
      [hintId, errors[field] && `${context}-${field}-error`]
        .filter(Boolean)
        .join(" ") || undefined,
    onChange: () => clearError(field),
    className: `mt-2 block min-h-11 w-full rounded-md border bg-paper px-3 py-2.5 text-base text-ink ${
      errors[field] ? "border-red-800" : "border-muted"
    }`,
  });
  const fieldProps = (
    field: InquiryField,
    required: boolean,
    hintId?: string,
  ) => ({
    ...controlProps(field, hintId),
    required,
    maxLength: MAX_LENGTH[field],
  });

  return (
    // method and action cover a submit that happens before scripts load.
    <form
      method="post"
      action="/api/inquiry"
      noValidate
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8"
    >
      <input type="hidden" name="context" value={context} />
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor={`${context}-${HONEYPOT_FIELD}`}>Leave this field empty</label>
        <input
          id={`${context}-${HONEYPOT_FIELD}`}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {INPUTS.map(({ name, label, type, autoComplete, required }) => (
          <div key={name}>
            <Label htmlFor={`${context}-${name}`} text={label} required={required} />
            <input
              {...fieldProps(name, required)}
              type={type}
              autoComplete={autoComplete}
            />
            <FieldError id={`${context}-${name}-error`} message={errors[name]} />
          </div>
        ))}
        <div className="sm:col-span-2">
          <Label
            htmlFor={`${context}-message`}
            text={copy.messageLabel}
            required={copy.messageRequired}
          />
          <textarea {...fieldProps("message", copy.messageRequired)} rows={5} />
          <FieldError id={`${context}-message-error`} message={errors.message} />
        </div>
        <div className="sm:col-span-2">
          <Label
            htmlFor={`${context}-heardAbout`}
            text="How did you hear about us?"
            required={false}
          />
          <select {...controlProps("heardAbout")} defaultValue="">
            <option value="">Select one</option>
            {HEARD_ABOUT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <FieldError
            id={`${context}-heardAbout-error`}
            message={errors.heardAbout}
          />
        </div>
        <div className="sm:col-span-2">
          <Label
            htmlFor={`${context}-heardAboutDetail`}
            text="Any details?"
            required={false}
          />
          <p
            id={`${context}-heardAboutDetail-hint`}
            className="mt-1 text-sm text-muted"
          >
            For example, what you searched or who referred you.
          </p>
          <input
            {...fieldProps(
              "heardAboutDetail",
              false,
              `${context}-heardAboutDetail-hint`,
            )}
            type="text"
            autoComplete="off"
          />
          <FieldError
            id={`${context}-heardAboutDetail-error`}
            message={errors.heardAboutDetail}
          />
        </div>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-muted">
        Please do not include Social Security numbers, bank details, or tax
        documents here. Our{" "}
        <Link
          href="/privacy-policy"
          className="text-accent underline underline-offset-4 hover:text-accent-strong"
        >
          Privacy Policy
        </Link>{" "}
        explains how we use what you send.
      </p>

      {/* Always mounted, so screen readers announce text added to them. */}
      <p role="status" aria-live="polite" className="sr-only">
        {pending ? "Sending your message." : ""}
      </p>
      <div role="alert" aria-live="assertive">
        {alert && (
          <p className="mt-6 rounded-md border border-red-300 bg-red-50 px-4 py-3 font-semibold text-red-800">
            {alert}
          </p>
        )}
      </div>

      <button
        type="submit"
        aria-disabled={pending}
        className="btn-primary mt-6 w-full cursor-pointer sm:w-auto"
      >
        {pending ? "Sending..." : copy.submit}
      </button>
    </form>
  );
}
