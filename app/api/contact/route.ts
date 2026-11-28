import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARS_PATTERN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

interface RateBucket {
  timestamps: number[];
}

const ipBuckets = new Map<string, RateBucket>();

function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARS_PATTERN, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "127.0.0.1";
}

function checkRateLimit(clientIp: string) {
  const windowMs = parsePositiveInt(process.env.RATE_LIMIT_WINDOW_MS, 60_000);
  const maxRequests = parsePositiveInt(process.env.RATE_LIMIT_MAX_REQUESTS, 5);
  const now = Date.now();

  if (ipBuckets.size >= 250) {
    for (const [key, bucket] of ipBuckets.entries()) {
      const active = bucket.timestamps.filter((ts) => now - ts < windowMs);
      if (active.length === 0) {
        ipBuckets.delete(key);
      } else {
        bucket.timestamps = active;
      }
    }
  }

  const bucket = ipBuckets.get(clientIp) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < windowMs);

  if (bucket.timestamps.length >= maxRequests) {
    const resetAt = (bucket.timestamps[0] ?? now) + windowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000));
    ipBuckets.set(clientIp, bucket);
    return {
      allowed: false,
      limit: maxRequests,
      remaining: 0,
      resetAt,
      retryAfterSeconds,
    };
  }

  bucket.timestamps.push(now);
  ipBuckets.set(clientIp, bucket);

  return {
    allowed: true,
    limit: maxRequests,
    remaining: Math.max(0, maxRequests - bucket.timestamps.length),
    resetAt: (bucket.timestamps[0] ?? now) + windowMs,
    retryAfterSeconds: 0,
  };
}

function buildEmailHtml(
  name: string,
  email: string,
  subject: string,
  message: string,
  inquiryId: string,
  submittedAt: string
): string {
  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#f6f8fc;padding:24px;color:#09152b;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:24px;">
        <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#065f46;">
          Portfolio Contact Inquiry
        </p>
        <h2 style="margin:0 0 16px;font-size:20px;color:#09152b;">
          ${escapeHtml(subject)}
        </h2>
        <p style="margin:0 0 8px;font-size:14px;"><strong>From:</strong> ${escapeHtml(name)} (&lt;${escapeHtml(email)}&gt;)</p>
        <p style="margin:0 0 16px;font-size:14px;"><strong>Submitted:</strong> ${escapeHtml(submittedAt)} (Ref: ${escapeHtml(inquiryId)})</p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;font-size:14px;line-height:1.6;white-space:pre-wrap;">
${escapeHtml(message)}
        </div>
      </div>
    </div>
  `.trim();
}

/**
 * Validates, rate-limits, and dispatches portfolio contact form submissions.
 */
export async function POST(request: NextRequest) {
  const clientIp = resolveClientIp(request);
  const rateLimit = checkRateLimit(clientIp);

  const rateHeaders = {
    "X-RateLimit-Limit": String(rateLimit.limit),
    "X-RateLimit-Remaining": String(rateLimit.remaining),
    "X-RateLimit-Reset": String(Math.ceil(rateLimit.resetAt / 1000)),
  };

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `Too many requests. Please try again in ${rateLimit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: {
          ...rateHeaders,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const contentLength = Number.parseInt(
    request.headers.get("content-length") || "0",
    10
  );
  if (Number.isFinite(contentLength) && contentLength > 32_768) {
    return NextResponse.json(
      { success: false, message: "Request payload is too large." },
      { status: 413, headers: rateHeaders }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Malformed JSON request payload." },
      { status: 400, headers: rateHeaders }
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      { success: false, message: "Request body must be a JSON object." },
      { status: 400, headers: rateHeaders }
    );
  }

  const payload = rawBody as Record<string, unknown>;
  const honeypot = sanitizeText(payload.website, 120);
  if (honeypot.length > 0) {
    return NextResponse.json(
      { success: true, message: "Thank you for your message." },
      { status: 200, headers: rateHeaders }
    );
  }

  const name = sanitizeText(payload.name, 100);
  const email = sanitizeText(payload.email, 160).toLowerCase();
  const subject = sanitizeText(payload.subject, 160) || "Portfolio Inquiry";
  const message = sanitizeText(payload.message, 3000);

  const errors: Record<string, string> = {};
  if (name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (message.length < 5) {
    errors.message = "Please include a short message (at least 5 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        success: false,
        message: Object.values(errors)[0],
        errors,
      },
      { status: 400, headers: rateHeaders }
    );
  }

  const id = crypto.randomUUID();
  const submittedAt = new Date().toISOString();

  const resendApiKey = process.env.RESEND_API_KEY?.trim() || "";
  const resendFrom =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";
  const recipientEmail =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || "risnakf14@gmail.com";
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim() || "";

  if (resendApiKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [recipientEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject} — ${name}`,
          html: buildEmailHtml(name, email, subject, message, id, submittedAt),
          text: [
            `Portfolio Contact Inquiry (${id})`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Subject: ${subject}`,
            `Submitted: ${submittedAt}`,
            "",
            message,
          ].join("\n"),
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!resendRes.ok) {
        const detail = await resendRes.text();
        console.error("[api/contact] Resend error:", resendRes.status, detail);
        return NextResponse.json(
          {
            success: false,
            message: `Unable to deliver email right now. Please try again or email ${recipientEmail} directly.`,
          },
          { status: 502, headers: rateHeaders }
        );
      }

      return NextResponse.json(
        {
          success: true,
          message: "Thank you! Your message has been delivered.",
          data: { id, createdAt: submittedAt, deliveryChannel: "resend" },
        },
        { status: 201, headers: rateHeaders }
      );
    } catch (error) {
      console.error("[api/contact] Resend request failed:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Email service timed out. Please try again shortly.",
        },
        { status: 502, headers: rateHeaders }
      );
    }
  }

  if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "portfolio.inquiry.created",
          id,
          submittedAt,
          inquiry: { name, email, subject, message },
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!hookRes.ok) {
        console.error("[api/contact] Webhook error:", hookRes.status);
        return NextResponse.json(
          {
            success: false,
            message: "Unable to deliver inquiry notification right now.",
          },
          { status: 502, headers: rateHeaders }
        );
      }

      return NextResponse.json(
        {
          success: true,
          message: "Thank you! Your message has been sent.",
          data: { id, createdAt: submittedAt, deliveryChannel: "webhook" },
        },
        { status: 201, headers: rateHeaders }
      );
    } catch (error) {
      console.error("[api/contact] Webhook request failed:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Notification service timed out. Please try again shortly.",
        },
        { status: 502, headers: rateHeaders }
      );
    }
  }

  if (process.env.NODE_ENV === "production") {
    console.error(
      "[api/contact] Missing RESEND_API_KEY or CONTACT_WEBHOOK_URL in production environment."
    );
    return NextResponse.json(
      {
        success: false,
        message: `Contact delivery is temporarily unavailable. Please email ${recipientEmail} directly.`,
      },
      { status: 503, headers: rateHeaders }
    );
  }

  // Local development fallback logs sanitized inquiry details without failing testing.
  console.info("[api/contact] Inquiry received (set RESEND_API_KEY in .env to email inbox):", {
    id,
    name,
    email,
    subject,
    submittedAt,
  });

  return NextResponse.json(
    {
      success: true,
      message: "Thank you! Your message has been received.",
      data: { id, createdAt: submittedAt, deliveryChannel: "log_only" },
    },
    { status: 201, headers: rateHeaders }
  );
}
