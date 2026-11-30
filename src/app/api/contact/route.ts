import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  contactEmail,
  createRateLimiter,
  validateContact,
} from "@/lib/contact";
import { LOCALE_COOKIE, resolveLocale, type Locale } from "@/lib/i18n";

const apiMessages: Record<
  Locale,
  {
    invalidOrigin: string;
    invalidContentType: string;
    tooLong: string;
    badRequest: string;
    highlightedFields: string;
    honeypot: string;
    unavailable: string;
    rateLimited: string;
    sent: string;
    deliveryFailed: string;
  }
> = {
  en: {
    invalidOrigin: "Please send your enquiry from the contact form on this site.",
    invalidContentType: "Please send the form as JSON.",
    tooLong: "Your message is too long.",
    badRequest: "Please check the form and try again.",
    highlightedFields: "Please check the highlighted fields.",
    honeypot: "Thank you.",
    unavailable:
      "The form is unavailable right now. Please email sulavbaral58@gmail.com directly.",
    rateLimited:
      "Too many enquiries. Please wait a few minutes or email me directly.",
    sent: "Your enquiry has been sent. Thank you — I’ll reply by email.",
    deliveryFailed:
      "Your message could not be sent. Please try again later or email sulavbaral58@gmail.com directly.",
  },
  de: {
    invalidOrigin:
      "Bitte senden Sie Ihre Anfrage direkt über das Kontaktformular dieser Website.",
    invalidContentType: "Bitte senden Sie das Formular als JSON.",
    tooLong: "Ihre Nachricht ist zu lang.",
    badRequest: "Bitte prüfen Sie Ihre Eingaben und versuchen Sie es erneut.",
    highlightedFields: "Bitte prüfen Sie die markierten Felder.",
    honeypot: "Vielen Dank.",
    unavailable:
      "Das Formular ist derzeit nicht verfügbar. Bitte schreiben Sie direkt an sulavbaral58@gmail.com.",
    rateLimited:
      "Zu viele Anfragen. Bitte warten Sie einige Minuten oder schreiben Sie mir direkt per E-Mail.",
    sent: "Ihre Anfrage wurde gesendet. Vielen Dank — ich antworte Ihnen per E-Mail.",
    deliveryFailed:
      "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie direkt an sulavbaral58@gmail.com.",
  },
};

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const allowRequest = createRateLimiter();
const configured = () =>
  Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
const failure = (error: string, status: number, extra = {}) =>
  NextResponse.json(
    { error, ...extra },
    { status, headers: { "Cache-Control": "no-store" } },
  );

export function GET() {
  return NextResponse.json(
    { available: configured() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  let locale = resolveLocale(request.cookies.get(LOCALE_COOKIE)?.value);
  let msg = apiMessages[locale];
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return failure(msg.invalidOrigin, 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return failure(msg.invalidContentType, 415);
  if (Number(request.headers.get("content-length")) > 32768)
    return failure(msg.tooLong, 413);
  let raw: unknown;
  try {
    const body = await request.text();
    if (Buffer.byteLength(body, "utf8") > 32768)
      return failure(msg.tooLong, 413);
    raw = JSON.parse(body);
  } catch {
    return failure(msg.badRequest, 400);
  }
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    const rawLocale = (raw as Record<string, unknown>).locale;
    if (rawLocale !== undefined) {
      locale = resolveLocale(rawLocale);
      msg = apiMessages[locale];
    }
  }
  const result = validateContact(raw, locale);
  if (!result.ok)
    return failure(msg.highlightedFields, 400, {
      fields: result.errors,
    });
  if (result.value.website) return NextResponse.json({ message: msg.honeypot });
  if (!configured())
    return failure(msg.unavailable, 503);

  // Bounded, per-instance protection. See README for deployment-wide rate limiting.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const rate = allowRequest(ip);
  if (!rate.allowed)
    return NextResponse.json(
      {
        error: msg.rateLimited,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfter),
          "Cache-Control": "no-store",
        },
      },
    );

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 15000,
    });
    await transporter.sendMail(
      contactEmail(
        result.value,
        process.env.GMAIL_USER!,
        process.env.CONTACT_EMAIL || "sulavbaral58@gmail.com",
      ),
    );
    // No visitor auto-reply: a secondary delivery cannot turn a received enquiry into a failure.
    return NextResponse.json(
      {
        message: msg.sent,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    console.error("Contact email delivery failed.");
    return failure(msg.deliveryFailed, 502);
  }
}
