import { NextResponse } from "next/server";
import { sendNotification, emailTemplate } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Honeypot: real users never fill this hidden field.
    if (data.company_website) {
      return NextResponse.json({ ok: true });
    }

    const required = ["name", "email", "service", "pickup", "delivery"];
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

    const html = emailTemplate("New Quote Request", [
      ["Service", String(data.service)],
      ["Name", String(data.name)],
      ["Company", String(data.company || "—")],
      ["Email", String(data.email)],
      ["Phone", String(data.phone || "—")],
      ["Pickup Location", String(data.pickup)],
      ["Delivery Location", String(data.delivery)],
      ["Pickup Date", String(data.date || "Flexible / not specified")],
      ["Freight Type", String(data.freightType || "—")],
      ["Weight (approx.)", String(data.weight || "—")],
      ["Dimensions / Pallets", String(data.dimensions || "—")],
      ["Additional Details", String(data.details || "—")],
    ]);

    await sendNotification({
      subject: `Quote Request — ${data.service} — ${data.name}`,
      html,
      replyTo: String(data.email),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Quote request failed:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your request. Please try again." },
      { status: 500 }
    );
  }
}
