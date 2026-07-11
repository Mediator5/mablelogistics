import { NextResponse } from "next/server";
import { sendNotification, emailTemplate } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Honeypot: real users never fill this hidden field.
    if (data.company_website) {
      return NextResponse.json({ ok: true });
    }

    const required = ["name", "email", "message"];
    for (const field of required) {
      if (!data[field] || String(data[field]).trim() === "") {
        return NextResponse.json(
          { ok: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email));
    if (!emailOk) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const html = emailTemplate("New Contact Message", [
      ["Name", String(data.name)],
      ["Email", String(data.email)],
      ["Phone", String(data.phone || "—")],
      ["Subject", String(data.subject || "General inquiry")],
      ["Message", String(data.message)],
    ]);

    await sendNotification({
      subject: `Website Contact — ${data.subject || "General inquiry"} — ${data.name}`,
      html,
      replyTo: String(data.email),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact message failed:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your message. Please try again." },
      { status: 500 }
    );
  }
}
