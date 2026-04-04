import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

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

  // Save to Supabase first — if this fails, we don't send the email
  const { error: dbError } = await supabase
    .from("signups")
    .insert({ name: safeName, email });

  if (dbError) {
    // Unique constraint violation — this email already signed up
    if (dbError.code === "23505") {
      return NextResponse.json({ error: "You're already on the waitlist!" }, { status: 409 });
    }
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  // Send waitlist confirmation email
  const { error: emailError } = await resend.emails.send({
    from: "Pulse <onboarding@resend.dev>",
    to: email,
    subject: "You're on the Pulse waitlist!",
    html: `
      <!DOCTYPE html>
      <html>
        <body style="background:#0a0a0a;color:#ffffff;font-family:Arial,sans-serif;padding:40px;margin:0;">
          <div style="max-width:480px;margin:0 auto;">

            <p style="color:#e53e3e;font-size:12px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:8px;">
              Pulse — Health Digital Twin
            </p>

            <h1 style="font-size:32px;font-weight:900;margin:0 0 16px;">
              You're on the list, ${safeName}.
            </h1>

            <p style="color:#888888;font-size:16px;line-height:1.6;margin-bottom:32px;">
              Thanks for signing up for early access to Pulse — the app that ingests your
              Apple Health data to predict silent diseases before they appear.
              We'll email you as soon as it's ready.
            </p>

            <p style="color:#444444;font-size:12px;margin-top:40px;">
              If you didn't request this, you can safely ignore it.
            </p>
          </div>
        </body>
      </html>
    `,
  });

  if (emailError) {
    // Signup was saved — don't fail the request just because the email had an issue
    console.error("Resend error:", emailError);
  }

  return NextResponse.json({ success: true });
}
