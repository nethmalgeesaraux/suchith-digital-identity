/*
 * Contact form submission — the single integration point.
 *
 * This project does not have a contact backend yet, so nothing is sent.
 * To enable the form, set CONTACT_ENDPOINT to a URL that accepts a JSON POST
 * (for example a route handler at src/app/api/contact/route.ts that emails you,
 * or a form service's endpoint). Until then, submitting reports that the
 * message was NOT sent, and the form points visitors to your email address.
 */

export const CONTACT_ENDPOINT: string | null = null;

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: "not-configured" | "failed" };

export async function submitContactMessage(payload: ContactPayload): Promise<SubmitResult> {
  if (!CONTACT_ENDPOINT) {
    return { ok: false, reason: "not-configured" };
  }

  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok ? { ok: true } : { ok: false, reason: "failed" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(values: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please add a subject (at least 3 characters).";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write a message (at least 10 characters).";
  }

  return errors;
}
