import { NextResponse } from "next/server";
import { contactServiceOptions } from "@/data/services";
import { sendContactEnquiryEmail } from "@/lib/email";
import { consumeRateLimit, extractClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 32 * 1024;
const IP_LIMIT = 5;
const EMAIL_LIMIT = 3;
const WINDOW_MS = 10 * 60 * 1000;

interface ContactRequestBody {
  fullName?: unknown;
  businessName?: unknown;
  email?: unknown;
  mobile?: unknown;
  serviceRequired?: unknown;
  message?: unknown;
  website?: unknown;
}

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function rateLimitHeaders(
  limit: number,
  remaining: number,
  resetAt: number,
  retryAfterSeconds?: number
) {
  const headers: Record<string, string> = {
    "Cache-Control": "no-store, private",
    "X-RateLimit-Limit": String(limit),
    "X-RateLimit-Remaining": String(remaining),
    "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
  };
  if (retryAfterSeconds !== undefined) {
    headers["Retry-After"] = String(retryAfterSeconds);
  }
  return headers;
}

function jsonNoStore(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {}
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store, private",
      ...extraHeaders,
    },
  });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonNoStore(
      { ok: false, error: "Request payload exceeds the maximum allowed size." },
      413
    );
  }

  const clientIp = extractClientIp(request);
  const ipRate = await consumeRateLimit(
    `contact:ip:${clientIp}`,
    IP_LIMIT,
    WINDOW_MS
  );

  if (!ipRate.serviceAvailable) {
    return jsonNoStore(
      {
        ok: false,
        error:
          "Enquiry protection service is temporarily unavailable. Please try again shortly or call Mitesh Lad (+91 75069 75815) or Divya Mistry (+91 88791 21125).",
      },
      503
    );
  }

  if (!ipRate.allowed) {
    return jsonNoStore(
      {
        ok: false,
        error:
          "Too many enquiry attempts from your network. Please wait a few minutes or call Mitesh Lad (+91 75069 75815) or Divya Mistry (+91 88791 21125).",
      },
      429,
      rateLimitHeaders(
        ipRate.limit,
        0,
        ipRate.resetAt,
        ipRate.retryAfterSeconds
      )
    );
  }

  let body: ContactRequestBody;

  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return jsonNoStore(
        { ok: false, error: "Request payload exceeds the maximum allowed size." },
        413
      );
    }
    body = JSON.parse(rawText) as ContactRequestBody;
  } catch {
    return jsonNoStore(
      { ok: false, error: "Invalid request payload." },
      400
    );
  }

  // Honeypot trap for automated spam bots (hidden from visual users and assistive tech)
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return jsonNoStore(
      { ok: false, error: "Unable to process submission." },
      400
    );
  }

  const fullName =
    typeof body.fullName === "string"
      ? stripHeaderNewlines(body.fullName)
      : "";
  const businessName =
    typeof body.businessName === "string"
      ? stripHeaderNewlines(body.businessName)
      : "";
  const email =
    typeof body.email === "string" ? stripHeaderNewlines(body.email) : "";
  const mobile =
    typeof body.mobile === "string" ? stripHeaderNewlines(body.mobile) : "";
  const serviceRequired =
    typeof body.serviceRequired === "string"
      ? stripHeaderNewlines(body.serviceRequired)
      : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (!fullName || fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = "Please enter your full name (2–120 characters).";
  }

  if (businessName.length > 160) {
    fieldErrors.businessName = "Business name must be 160 characters or fewer.";
  }

  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const digitsOnly = mobile.replace(/\D/g, "");
  if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 13) {
    fieldErrors.mobile = "Please enter a valid 10-digit mobile number.";
  }

  if (!serviceRequired || serviceRequired.length > 120) {
    fieldErrors.serviceRequired = "Please select a service.";
  } else if (!contactServiceOptions.includes(serviceRequired)) {
    fieldErrors.serviceRequired = "Please select a valid service option.";
  }

  if (!message || message.length < 10 || message.length > 5000) {
    fieldErrors.message =
      "Please provide at least a brief overview (10–5000 characters) of your requirements.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return jsonNoStore(
      {
        ok: false,
        error: "Please review and correct the highlighted fields.",
        fieldErrors,
      },
      400
    );
  }

  const emailRate = await consumeRateLimit(
    `contact:email:${email.toLowerCase()}`,
    EMAIL_LIMIT,
    WINDOW_MS
  );

  if (!emailRate.serviceAvailable) {
    return jsonNoStore(
      {
        ok: false,
        error:
          "Enquiry protection service is temporarily unavailable. Please try again shortly or call Mitesh Lad (+91 75069 75815) or Divya Mistry (+91 88791 21125).",
      },
      503
    );
  }

  if (!emailRate.allowed) {
    return jsonNoStore(
      {
        ok: false,
        error:
          "Too many enquiries were recently submitted for this email address. Please wait a few minutes or call Mitesh Lad (+91 75069 75815) or Divya Mistry (+91 88791 21125).",
      },
      429,
      rateLimitHeaders(
        emailRate.limit,
        0,
        emailRate.resetAt,
        emailRate.retryAfterSeconds
      )
    );
  }

  const outcome = await sendContactEnquiryEmail({
    fullName,
    businessName,
    email,
    mobile,
    serviceRequired,
    message,
  });

  if (!outcome.ok) {
    const errorMessage =
      outcome.status === 503
        ? "Email delivery is not yet configured on the server. Please contact Mitesh Lad (+91 75069 75815) or Divya Mistry (+91 88791 21125)."
        : "We could not send your enquiry right now due to an email delivery error. Please try again or call Mitesh Lad (+91 75069 75815) or Divya Mistry (+91 88791 21125).";

    return jsonNoStore({ ok: false, error: errorMessage }, outcome.status);
  }

  return jsonNoStore(
    {
      ok: true,
      message:
        "Thank you for contacting MD & ASSOCIATE. Your enquiry has been submitted successfully. We will get back to you soon.",
    },
    200,
    rateLimitHeaders(
      Math.min(ipRate.limit, emailRate.limit),
      Math.min(ipRate.remaining, emailRate.remaining),
      Math.min(ipRate.resetAt, emailRate.resetAt)
    )
  );
}
