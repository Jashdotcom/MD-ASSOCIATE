import crypto from "node:crypto";
import { Resend } from "resend";
import nodemailer, { type Transporter } from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

export interface ContactEmailPayload {
  fullName: string;
  businessName: string;
  email: string;
  mobile: string;
  serviceRequired: string;
  message: string;
}

export type EmailProviderName = "resend" | "gmail-smtp";

export type EmailSendOutcome =
  | {
      ok: true;
      provider: EmailProviderName;
      messageId?: string;
    }
  | {
      ok: false;
      status: 502 | 503;
      provider?: EmailProviderName;
      reason: "not_configured" | "partial_resend_config" | "delivery_failed";
    };

let cachedResendKey = "";
let cachedResendClient: Resend | null = null;
let cachedTransporterKey = "";
let cachedTransporter: Transporter<SMTPTransport.SentMessageInfo> | null = null;
let loggedProviderOnce = false;
let shutdownHooksRegistered = false;

export function closeEmailTransporters(): void {
  if (cachedTransporter) {
    try {
      cachedTransporter.close();
    } catch {}
    cachedTransporter = null;
    cachedTransporterKey = "";
  }
}

function registerShutdownHooks(): void {
  if (shutdownHooksRegistered || typeof process === "undefined") return;
  shutdownHooksRegistered = true;
  const handleSignal = () => {
    closeEmailTransporters();
  };
  process.once("SIGTERM", handleSignal);
  process.once("SIGINT", handleSignal);
}

function isSet(value: string | undefined, placeholders: string[] = []): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  return !placeholders.some((p) => lower === p || lower.includes(p));
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getResendClient(apiKey: string): Resend {
  const baseUrl = process.env.RESEND_BASE_URL?.trim() || "";
  const cacheKey = `${apiKey.slice(0, 6)}:${apiKey.length}:${baseUrl}`;
  if (cachedResendClient && cachedResendKey === cacheKey) {
    return cachedResendClient;
  }
  cachedResendClient = new Resend(apiKey);
  cachedResendKey = cacheKey;
  return cachedResendClient;
}

function getSmtpTransporter(config: {
  smtpHost?: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  smtpPass: string;
}): Transporter<SMTPTransport.SentMessageInfo> {
  const key = `${config.smtpHost || "gmail"}:${config.smtpPort}:${config.smtpSecure}:${config.smtpUser}`;
  if (cachedTransporter && cachedTransporterKey === key) {
    return cachedTransporter;
  }

  const timeouts = {
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  };

  cachedTransporter = nodemailer.createTransport(
    config.smtpHost
      ? {
          host: config.smtpHost,
          port: config.smtpPort,
          secure: config.smtpSecure,
          pool: true,
          maxConnections: 3,
          maxMessages: 50,
          ...timeouts,
          auth: {
            user: config.smtpUser,
            pass: config.smtpPass,
          },
        }
      : {
          service: "gmail",
          pool: true,
          maxConnections: 3,
          maxMessages: 50,
          ...timeouts,
          auth: {
            user: config.smtpUser,
            pass: config.smtpPass,
          },
        }
  );
  cachedTransporterKey = key;
  registerShutdownHooks();
  return cachedTransporter;
}

function formatEnquiryContent(payload: ContactEmailPayload) {
  const subject = `New Website Enquiry – MD & ASSOCIATE (${payload.serviceRequired})`;

  const textBody = [
    "New Website Enquiry – MD & ASSOCIATE",
    "======================================",
    `Visitor's Name: ${payload.fullName}`,
    `Business Name: ${payload.businessName || "Not provided"}`,
    `Email Address: ${payload.email}`,
    `Phone Number: ${payload.mobile}`,
    `Subject / Service Required: ${payload.serviceRequired}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #262936; max-width: 640px; margin: 0 auto; border: 1px solid #DCE8F2; border-radius: 6px; overflow: hidden;">
      <div style="background-color: #342C58; color: #FFFFFF; padding: 20px 24px; border-bottom: 3px solid #00A0E3;">
        <h2 style="margin: 0; font-size: 20px; font-weight: 600;">New Website Enquiry – MD &amp; ASSOCIATE</h2>
      </div>
      <div style="padding: 24px; background-color: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #342C58; width: 180px;">Visitor&apos;s Name:</td>
            <td style="padding: 8px 0;">${escapeHtml(payload.fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #342C58;">Business Name:</td>
            <td style="padding: 8px 0;">${escapeHtml(payload.businessName || "Not provided")}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #342C58;">Email Address:</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color: #0070A3;">${escapeHtml(payload.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #342C58;">Phone Number:</td>
            <td style="padding: 8px 0;">${escapeHtml(payload.mobile)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #342C58;">Subject / Service:</td>
            <td style="padding: 8px 0;">${escapeHtml(payload.serviceRequired)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background-color: #F2F8FC; border-left: 4px solid #00A0E3; border-radius: 4px;">
          <p style="margin: 0 0 8px 0; font-weight: 600; color: #342C58; font-size: 13px; text-transform: uppercase;">Message</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(payload.message)}</p>
        </div>
      </div>
    </div>
  `;

  return { subject, textBody, htmlBody };
}

/**
 * Sends a contact enquiry with Resend as primary provider and Gmail SMTP
 * as temporary fallback ONLY when Resend is not configured.
 * If Resend is configured and fails, never auto-fallback to Gmail SMTP to avoid
 * duplicate emails after ambiguous API failures.
 */
export async function sendContactEnquiryEmail(
  payload: ContactEmailPayload
): Promise<EmailSendOutcome> {
  const receiverEmail =
    process.env.CONTACT_EMAIL?.trim() ||
    process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
    "md.associate1717@gmail.com";

  const resendApiKey = process.env.RESEND_API_KEY;
  const resendFromEmail = process.env.RESEND_FROM_EMAIL;
  const hasResendKey = isSet(resendApiKey, ["re_your_api_key", "your-resend"]);
  const hasResendFrom = isSet(resendFromEmail, [
    "yourdomain.com",
    "your-verified-domain",
    "placeholder",
  ]);

  const { subject, textBody, htmlBody } = formatEnquiryContent(payload);

  // 1. Primary provider: Resend
  if (hasResendKey && hasResendFrom) {
    if (!loggedProviderOnce) {
      loggedProviderOnce = true;
      console.info("[email] Active provider configured: resend");
    }

    try {
      const resend = getResendClient(resendApiKey.trim());
      const { data, error } = await resend.emails.send(
        {
          from: resendFromEmail.trim(),
          to: [receiverEmail],
          replyTo: payload.email,
          subject,
          text: textBody,
          html: htmlBody,
        },
        {
          signal: AbortSignal.timeout(10000),
          idempotencyKey: `contact-${crypto.randomUUID()}`,
        }
      );

      if (error || !data?.id) {
        console.error("[email] Resend delivery failed (no SMTP fallback):", {
          errorName: error?.name || "unknown_error",
          statusCode: error?.statusCode ?? null,
          message: error?.message || "Missing response email id",
        });
        return {
          ok: false,
          status: 502,
          provider: "resend",
          reason: "delivery_failed",
        };
      }

      return {
        ok: true,
        provider: "resend",
        messageId: data.id,
      };
    } catch (err) {
      console.error("[email] Resend request threw exception (no SMTP fallback):", {
        message: err instanceof Error ? err.message : "Unknown exception",
      });
      return {
        ok: false,
        status: 502,
        provider: "resend",
        reason: "delivery_failed",
      };
    }
  }

  // Catch partial Resend setup rather than silently diverging from operator intent
  if (hasResendKey !== hasResendFrom) {
    console.error("[email] Partial Resend configuration detected:", {
      hasResendApiKey: hasResendKey,
      hasResendFromEmail: hasResendFrom,
    });
    return {
      ok: false,
      status: 503,
      provider: "resend",
      reason: "partial_resend_config",
    };
  }

  // 2. Fallback provider when Resend is not configured: Gmail / custom SMTP
  const smtpUser =
    process.env.SMTP_USER?.trim() || process.env.GMAIL_USER?.trim();
  const smtpPass =
    process.env.SMTP_PASS?.trim() || process.env.GMAIL_APP_PASSWORD?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const parsedPort = process.env.SMTP_PORT
    ? Number(process.env.SMTP_PORT)
    : 465;
  const smtpPort =
    Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
  const smtpSecure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
    : smtpPort === 465;

  const hasValidSmtp =
    isSet(smtpUser, ["your-email@gmail.com"]) &&
    isSet(smtpPass, ["your-16-char-gmail-app-password"]);

  if (!hasValidSmtp || !smtpUser || !smtpPass) {
    console.warn("[email] No email provider configured:", {
      hasResendApiKey: hasResendKey,
      hasResendFromEmail: hasResendFrom,
      hasSmtpHost: Boolean(smtpHost),
      hasSmtpUser: Boolean(smtpUser),
      hasSmtpPass: isSet(smtpPass, ["your-16-char-gmail-app-password"]),
    });
    return {
      ok: false,
      status: 503,
      reason: "not_configured",
    };
  }

  if (!loggedProviderOnce) {
    loggedProviderOnce = true;
    console.info("[email] Active fallback provider configured: gmail-smtp", {
      hasSmtpHost: Boolean(smtpHost),
      smtpPort,
      smtpSecure,
    });
  }

  try {
    const transporter = getSmtpTransporter({
      smtpHost,
      smtpPort,
      smtpSecure,
      smtpUser,
      smtpPass,
    });

    const info = await transporter.sendMail({
      from: {
        name: "MD & ASSOCIATE Website",
        address: smtpUser,
      },
      to: receiverEmail,
      replyTo: {
        name: payload.fullName,
        address: payload.email,
      },
      subject,
      text: textBody,
      html: htmlBody,
    });

    return {
      ok: true,
      provider: "gmail-smtp",
      messageId: info.messageId,
    };
  } catch (err) {
    console.error("[email] SMTP fallback delivery failed:", {
      message: err instanceof Error ? err.message : "Unknown SMTP error",
    });
    return {
      ok: false,
      status: 502,
      provider: "gmail-smtp",
      reason: "delivery_failed",
    };
  }
}
