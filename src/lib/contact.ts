import type { Locale } from "./i18n";

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
};
export type ValidationResult =
  | { ok: true; value: ContactMessage }
  | { ok: false; errors: Record<string, string> };

const validationMessages: Record<
  Locale,
  {
    form: string;
    name: string;
    email: string;
    subject: string;
    message: string;
  }
> = {
  en: {
    form: "Please check the form and try again.",
    name: "Enter your name (up to 80 characters).",
    email: "Enter a valid email address.",
    subject: "Enter a project title between 3 and 160 characters.",
    message: "Write between 20 and 5,000 characters about your project.",
  },
  de: {
    form: "Bitte prüfen Sie Ihre Eingaben und versuchen Sie es erneut.",
    name: "Geben Sie Ihren Namen ein (maximal 80 Zeichen).",
    email: "Geben Sie eine gültige E-Mail-Adresse ein.",
    subject: "Geben Sie einen Projekttitel zwischen 3 und 160 Zeichen ein.",
    message: "Schreiben Sie zwischen 20 und 5.000 Zeichen über Ihr Anliegen.",
  },
};

export function validateContact(
  raw: unknown,
  locale: Locale = "en",
): ValidationResult {
  const messages = validationMessages[locale] ?? validationMessages.en;
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return {
      ok: false,
      errors: { form: messages.form },
    };
  const data = raw as Record<string, unknown>;
  const value = Object.fromEntries(
    ["name", "email", "subject", "message"].map((key) => {
      const field = data[key];
      return [key, typeof field === "string" ? field.trim() : ""];
    }),
  ) as ContactMessage;
  const errors: Record<string, string> = {};
  if (!value.name || value.name.length > 80 || /[\r\n\0]/.test(value.name))
    errors.name = messages.name;
  if (
    value.email.length > 254 ||
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value.email)
  )
    errors.email = messages.email;
  if (
    value.subject.length < 3 ||
    value.subject.length > 160 ||
    /[\r\n\0]/.test(value.subject)
  )
    errors.subject = messages.subject;
  if (
    value.message.length < 20 ||
    value.message.length > 5000 ||
    value.message.includes("\0")
  )
    errors.message = messages.message;
  if (data.website !== undefined && typeof data.website !== "string")
    errors.form = messages.form;
  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    value: {
      ...value,
      website: typeof data.website === "string" ? data.website : "",
    },
  };
}

export function contactEmail(value: ContactMessage, from: string, to: string) {
  // Plain text keeps visitor-provided HTML out of email rendering.
  return {
    from,
    to,
    replyTo: value.email,
    subject: `Portfolio enquiry: ${value.subject}`,
    text: `From: ${value.name}\nEmail: ${value.email}\nProject: ${value.subject}\n\n${value.message}`,
  };
}

export function createRateLimiter(limit = 3, windowMs = 10 * 60 * 1000) {
  const attempts = new Map<string, { count: number; reset: number }>();
  return (key: string, now = Date.now()) => {
    for (const [id, entry] of attempts)
      if (entry.reset <= now) attempts.delete(id);
    let entry = attempts.get(key);
    if (!entry) {
      if (attempts.size >= 1000) attempts.delete(attempts.keys().next().value!);
      entry = { count: 0, reset: now + windowMs };
      attempts.set(key, entry);
    }
    entry.count += 1;
    return {
      allowed: entry.count <= limit,
      retryAfter: Math.max(1, Math.ceil((entry.reset - now) / 1000)),
    };
  };
}
