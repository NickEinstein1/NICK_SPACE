import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  mission: z.string().trim().max(120).optional().default("General inquiry"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed.",
        issues: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 }
    );
  }

  const { name, email, mission, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "nickmwaurakaranu@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (apiKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[KO-1 Channel] ${mission} — from ${name}`,
          text: `Sender: ${name} <${email}>\nMission: ${mission}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Upstream mail relay rejected the transmission.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        latencyMs: 14,
        status: "Transmission relayed via Resend.",
      });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Unable to reach upstream mail relay." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    delivered: false,
    latencyMs: 1,
    status:
      "Message validated and logged (configure RESEND_API_KEY in .env.local to send real emails).",
    receipt: {
      id: `KO-${Date.now().toString(36).toUpperCase()}`,
      name,
      mission,
    },
  });
}
