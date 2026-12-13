import { NextResponse } from "next/server";

const ALLOWED_ORIGIN = "https://www.dhruvisoftwaresolutions.com";
const MAX_PAYLOAD_BYTES = 16 * 1024; // 16 KB
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ALLOWED_KEYS = new Set([
  "name",
  "company",
  "email",
  "phone",
  "projectType",
  "description",
  "website",
]);

const STRICT_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const ipRequestLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (ipRequestLog.size > 5000) {
    for (const [key, timestamps] of ipRequestLog.entries()) {
      if (!timestamps.some((t) => t > windowStart)) {
        ipRequestLog.delete(key);
      }
    }
  }

  const recent = (ipRequestLog.get(ip) || []).filter((ts) => ts > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipRequestLog.set(ip, recent);
    return { limited: true, retryAfterSeconds };
  }

  recent.push(now);
  ipRequestLog.set(ip, recent);
  return { limited: false, retryAfterSeconds: 0 };
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    if (process.env.NODE_ENV === "production") {
      const origin = request.headers.get("origin");
      if (origin !== ALLOWED_ORIGIN) {
        return NextResponse.json(
          { success: false, message: "Request origin is not permitted." },
          { status: 403 }
        );
      }
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        { success: false, message: "Content-Type must be application/json." },
        { status: 415 }
      );
    }

    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const declaredBytes = Number(contentLengthHeader);
      if (Number.isFinite(declaredBytes) && declaredBytes > MAX_PAYLOAD_BYTES) {
        return NextResponse.json(
          { success: false, message: "Request payload exceeds the 16 KB limit." },
          { status: 413 }
        );
      }
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { success: false, message: "Request payload exceeds the 16 KB limit." },
        { status: 413 }
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { success: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const body = parsed as Record<string, unknown>;
    const keys = Object.keys(body);
    for (const key of keys) {
      if (!ALLOWED_KEYS.has(key)) {
        return NextResponse.json(
          { success: false, message: "Unexpected field in request payload." },
          { status: 400 }
        );
      }
      if (body[key] !== undefined && typeof body[key] !== "string") {
        return NextResponse.json(
          { success: false, message: "Invalid field type in request payload." },
          { status: 400 }
        );
      }
    }

    const clientIp = getClientIp(request);
    const rateCheck = isRateLimited(clientIp);
    if (rateCheck.limited) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please wait a few minutes before submitting again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSeconds),
          },
        }
      );
    }

    // Honeypot check: silently reject automated bot submissions without forwarding
    const honeypot = sanitizeSingleLine(body.website, 200);
    if (honeypot.length > 0) {
      return NextResponse.json({
        success: true,
        message: "Inquiry received.",
      });
    }

    const name = sanitizeSingleLine(body.name, 100);
    const company = sanitizeSingleLine(body.company, 100);
    const email = sanitizeSingleLine(body.email, 150);
    const phone = sanitizeSingleLine(body.phone, 25);
    const projectType = sanitizeSingleLine(body.projectType, 100) || "Custom Software Development";
    const description = sanitizeMultiline(body.description, 2000);

    if (name.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please provide your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!STRICT_EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    if (description.length < 15) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a brief overview of your requirements (at least 15 characters).",
        },
        { status: 400 }
      );
    }

    const submittedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL || "prathameshmaske007@gmail.com";

    const inquiryDetails = [
      "========================================",
      " 📌 NEW WEBSITE PROJECT INQUIRY",
      "========================================",
      `• Your Full Name: ${name}`,
      `• Company / Organization: ${company || "Individual / N/A"}`,
      `• Work Email Address: ${email}`,
      `• Phone / WhatsApp: ${phone || "N/A"}`,
      `• Project Type: ${projectType}`,
      "----------------------------------------",
      "• Project Overview & Objectives:",
      description,
      "========================================",
      `Submitted At: ${submittedAt}`,
    ].join("\n");

    const googleFormActionUrl =
      process.env.GOOGLE_FORM_ACTION_URL ||
      "https://docs.google.com/forms/d/e/1FAIpQLSfYQbVfznBQFMQgZD16RzTuBqCF3ZjUEBu2DpwIcQq4FUcEYw/formResponse";
    const googleFormViewUrl = googleFormActionUrl.replace(/\/formResponse$/, "/viewform");

    let submittedToGoogle = false;

    try {
      const viewRes = await fetch(googleFormViewUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        },
        cache: "no-store",
      });

      const htmlText = await viewRes.text();
      const fbzxMatch = htmlText.match(/name="fbzx"\s+value="(-?\d+)"/);
      const fbzxToken = fbzxMatch ? fbzxMatch[1] : "";

      const params = new URLSearchParams();
      params.append("entry.1500870667", inquiryDetails);
      params.append("fvv", "1");
      params.append("pageHistory", "0");
      if (fbzxToken) {
        params.append("fbzx", fbzxToken);
      }

      const gfRes = await fetch(googleFormActionUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        },
        body: params.toString(),
      });

      if (gfRes.ok || gfRes.status === 200 || gfRes.status === 302) {
        submittedToGoogle = true;
      }
    } catch {
      console.error("Upstream Google Form delivery failed.");
    }

    let submittedToFormSubmit = false;

    try {
      const payload = {
        _subject: `[Dhruvi Software] New Project Inquiry from ${name}`,
        _captcha: "false",
        _template: "table",
        _replyto: email,
        "Client Name": name,
        "Company Name": company || "N/A",
        "Client Email": email,
        "Phone / WhatsApp": phone || "N/A",
        "Project Type": projectType,
        "Project Overview": description,
        "Submitted At": submittedAt,
      };

      const fsRes = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: ALLOWED_ORIGIN,
          Referer: `${ALLOWED_ORIGIN}/`,
        },
        body: JSON.stringify(payload),
      });

      if (fsRes.ok) {
        submittedToFormSubmit = true;
      }
    } catch {
      console.error("Upstream email relay delivery failed.");
    }

    if (!submittedToGoogle && !submittedToFormSubmit) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Unable to deliver your inquiry at the moment. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project inquiry recorded successfully.",
    });
  } catch {
    console.error("Unhandled error processing contact submission.");
    return NextResponse.json(
      { success: false, message: "An error occurred while processing your request." },
      { status: 500 }
    );
  }
}
