/**
 * Receives LeadForm submissions and emails them to siteConfig.email.
 *
 * Set these environment variables in Vercel before launch:
 *   RESEND_API_KEY      API key from resend.com
 *   INQUIRY_FROM_EMAIL  Sender on a domain verified in Resend, for example
 *                       "Website <website@solutionaccountants.com>"
 *
 * Until both are set, development logs a notice and reports success, while
 * production returns a 503 that asks the visitor to email us. That way no
 * inquiry is ever confirmed and then lost. To use Postmark or a CRM instead,
 * replace the body of deliver().
 */
import {
  HONEYPOT_FIELD,
  isRecord,
  validateInquiry,
  type Inquiry,
  type InquiryResponse,
} from "@/lib/inquiry";
import { siteConfig } from "@/lib/site-config";

const MAX_BODY_BYTES = 20_000;
const SUCCESS =
  "Thank you. We have your message, and a member of our Park City team will follow up with you.";
const UNAVAILABLE = `We could not send your message just now. Please email us at ${siteConfig.email} instead.`;

function reply(body: InquiryResponse, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

/** Reads JSON, or form data if the form was submitted before scripts loaded. */
async function readBody(request: Request): Promise<unknown> {
  const type = request.headers.get("content-type") ?? "";
  try {
    return type.includes("application/json")
      ? await request.json()
      : Object.fromEntries(await request.formData());
  } catch {
    return undefined;
  }
}

async function deliver(inquiry: Inquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;

  if (!apiKey || !from) {
    console.warn(
      "[inquiry] Not delivered: set RESEND_API_KEY and INQUIRY_FROM_EMAIL.",
    );
    return process.env.NODE_ENV !== "production";
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [siteConfig.email],
        reply_to: inquiry.email,
        subject: `Website inquiry (${inquiry.context}): ${inquiry.name}`,
        text: [
          `Name: ${inquiry.name}`,
          `Email: ${inquiry.email}`,
          `Phone: ${inquiry.phone || "Not given"}`,
          `Business: ${inquiry.company || "Not given"}`,
          `Heard about us: ${inquiry.heardAbout || "Not given"}`,
          `Source details: ${inquiry.heardAboutDetail || "Not given"}`,
          "",
          inquiry.message || "No message.",
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) {
      console.error(`[inquiry] Email provider returned ${response.status}.`);
    }
    return response.ok;
  } catch (error) {
    console.error(
      "[inquiry] Email provider request failed:",
      error instanceof Error ? error.name : "unknown error",
    );
    return false;
  }
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return reply({ ok: false, message: "That message is too long." }, 413);
  }

  const body = await readBody(request);
  if (!isRecord(body)) {
    return reply({ ok: false, message: "We could not read that request." }, 400);
  }

  // Bots get a normal-looking answer so they do not learn to skip the field.
  if (body[HONEYPOT_FIELD]) return reply({ ok: true, message: SUCCESS });

  const result = validateInquiry(body);
  if (!result.valid) {
    return reply(
      {
        ok: false,
        message: "Please fix the highlighted fields and try again.",
        errors: result.errors,
      },
      422,
    );
  }

  const delivered = await deliver(result.inquiry);
  // Names, emails, and messages stay out of the logs on purpose.
  console.info(
    `[inquiry] context=${result.inquiry.context} accepted=${delivered}`,
  );

  return delivered
    ? reply({ ok: true, message: SUCCESS })
    : reply({ ok: false, message: UNAVAILABLE }, 503);
}
