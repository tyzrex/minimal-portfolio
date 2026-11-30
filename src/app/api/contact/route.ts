import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  contactEmail,
  createRateLimiter,
  validateContact,
} from "@/lib/contact";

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
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return failure(
      "Please send your enquiry from the contact form on this site.",
      403,
    );
  if (!request.headers.get("content-type")?.includes("application/json"))
    return failure("Please send the form as JSON.", 415);
  if (Number(request.headers.get("content-length")) > 32768)
    return failure("Your message is too long.", 413);
  let raw: unknown;
  try {
    const body = await request.text();
    if (Buffer.byteLength(body, "utf8") > 32768)
      return failure("Your message is too long.", 413);
    raw = JSON.parse(body);
  } catch {
    return failure("Please check the form and try again.", 400);
  }
  const result = validateContact(raw);
  if (!result.ok)
    return failure("Please check the highlighted fields.", 400, {
      fields: result.errors,
    });
  if (result.value.website) return NextResponse.json({ message: "Thank you." });
  if (!configured())
    return failure(
      "The form is unavailable right now. Please email sulavbaral58@gmail.com directly.",
      503,
    );

  // Bounded, per-instance protection. See README for deployment-wide rate limiting.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const rate = allowRequest(ip);
  if (!rate.allowed)
    return NextResponse.json(
      {
        error:
          "Too many enquiries. Please wait a few minutes or email me directly.",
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
        message: "Your enquiry has been sent. Thank you — I’ll reply by email.",
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    console.error("Contact email delivery failed.");
    return failure(
      "Your message could not be sent. Please try again later or email sulavbaral58@gmail.com directly.",
      502,
    );
  }
}
