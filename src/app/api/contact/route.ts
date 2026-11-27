import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    // Honeypot check: silently reject automated bot submissions without polluting sheets
    const honeypot = sanitizeText(body.website, 200);
    if (honeypot.length > 0) {
      return NextResponse.json({
        success: true,
        message: "Inquiry received.",
      });
    }

    const name = sanitizeText(body.name, 120);
    const company = sanitizeText(body.company, 120);
    const email = sanitizeText(body.email, 180);
    const phone = sanitizeText(body.phone, 40);
    const projectType = sanitizeText(body.projectType, 120) || "Custom Software Development";
    const description = sanitizeText(body.description, 5000);

    if (name.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please provide your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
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

    // Structured multi-line inquiry report block matching website form fields exactly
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
    } catch (err) {
      console.error("Google Form submission error:", err);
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
          Origin: "https://www.dhruvisoftwaresolutions.com",
          Referer: "https://www.dhruvisoftwaresolutions.com/",
        },
        body: JSON.stringify(payload),
      });

      if (fsRes.ok) {
        submittedToFormSubmit = true;
      }
    } catch (err) {
      console.error("FormSubmit dispatch error:", err);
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
      provider: submittedToGoogle ? "Google Form" : "Email Relay",
    });
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred while processing your request." },
      { status: 500 }
    );
  }
}
