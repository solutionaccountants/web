/** Inquiry types and validation, shared by LeadForm and /api/inquiry. */

export type InquiryContext = "free-review" | "contact";
export type InquiryField = "name" | "email" | "phone" | "company" | "message";
export type InquiryErrors = Partial<Record<InquiryField, string>>;

export interface Inquiry extends Record<InquiryField, string> {
  context: InquiryContext;
}

export type InquiryResponse =
  | { ok: true; message: string }
  | { ok: false; message: string; errors?: InquiryErrors };

export type ValidationResult =
  | { valid: true; inquiry: Inquiry }
  | { valid: false; errors: InquiryErrors };

/** Display order, which is also the order focus looks for the first error. */
export const INQUIRY_FIELDS: readonly InquiryField[] = [
  "name",
  "email",
  "phone",
  "company",
  "message",
];

export const MAX_LENGTH: Readonly<Record<InquiryField, number>> = {
  name: 100,
  email: 254,
  phone: 30,
  company: 120,
  message: 2000,
};

/** Hidden field that people never see. Any value in it means a bot. */
export const HONEYPOT_FIELD = "referral_code";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateInquiry(
  input: Record<string, unknown>,
): ValidationResult {
  const text = (field: InquiryField) => {
    const value = input[field];
    if (typeof value !== "string") return "";
    // Only the message may span lines.
    return field === "message"
      ? value.trim()
      : value.replace(/\s+/g, " ").trim();
  };

  const inquiry: Inquiry = {
    context: input.context === "contact" ? "contact" : "free-review",
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    company: text("company"),
    message: text("message"),
  };
  const errors: InquiryErrors = {};

  for (const field of INQUIRY_FIELDS) {
    if (inquiry[field].length > MAX_LENGTH[field]) {
      errors[field] = `Please keep this under ${MAX_LENGTH[field]} characters.`;
    }
  }
  if (!inquiry.name) errors.name = "Please enter your name.";
  if (!inquiry.email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL.test(inquiry.email)) {
    errors.email = "Please enter a full email address, such as name@example.com.";
  }
  if (inquiry.phone && inquiry.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Please enter a 10-digit phone number, or leave this blank.";
  }
  if (inquiry.context === "contact" && !inquiry.message) {
    errors.message = "Please tell us how we can help.";
  }

  return Object.keys(errors).length > 0
    ? { valid: false, errors }
    : { valid: true, inquiry };
}
