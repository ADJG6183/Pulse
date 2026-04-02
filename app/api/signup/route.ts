import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);
const downloadLink = process.env.DOWNLOAD_LINK ?? "#";

// Proper email format check
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Strip HTML tags to prevent XSS in email template
function sanitize(str: string): string {
  return str.replace(/[<>"'&]/g, "");
}

export async function POST(req: NextRequest) {
  const { name, email } = await req.json();

  if (
    !name || typeof name !== "string" || name.trim().length < 1 ||
    !email || typeof email !== "string" || !EMAIL_REGEX.test(email)
  ) {
    return NextResponse.json({ error: "Invalid name or email." }, { status: 400 });
  }

  const safeName = sanitize(name.trim());

  const { error } = await resend.emails.send({
    from: "Pulse <onboarding@resend.dev>", // update with your verified domain later
    to: email,
    subject: "Thanks for signing up for Pulse! — here's your Pulse download link",
    html: `
      <!DOCTYPE html>
      <html>
        <body style="background:#0a0a0a;color:#ffffff;font-family:Arial,sans-serif;padding:40px;margin:0;">
          <div style="max-width:480px;margin:0 auto;">

            <p style="color:#e53e3e;font-size:12px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:8px;">
              Pulse — Health Digital Twin
            </p>

            <h1 style="font-size:32px;font-weight:900;margin:0 0 16px;">
              Welcome, ${safeName}.
            </h1>

            <p style="color:#888888;font-size:16px;line-height:1.6;margin-bottom:32px;">
              You're getting early access to Pulse — the app that ingests your
              Apple Health data to predict silent diseases before they appear.
            </p>

            <a
              href="${downloadLink}"
              style="display:inline-block;background:#e53e3e;color:#ffffff;font-weight:700;font-size:16px;padding:16px 32px;border-radius:100px;text-decoration:none;"
            >
              Download Pulse →
            </a>

            <p style="color:#444444;font-size:12px;margin-top:40px;">
              If you didn't request this, you can safely ignore it.
            </p>
          </div>
        </body>
      </html>
    `,
  });

  if (error) {
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
