import nodemailer from "nodemailer";

const MAIL_TO = process.env.MAIL_TO || "lmack8100@gmail.com";

export function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error(
      "Email is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD in .env.local"
    );
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

type SendArgs = {
  subject: string;
  html: string;
  replyTo?: string;
};

export async function sendNotification({ subject, html, replyTo }: SendArgs) {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Mable Logistics Website" <${process.env.GMAIL_USER}>`,
    to: MAIL_TO,
    subject,
    html,
    replyTo,
  });
}

/** Shared email shell so notifications look branded and consistent. */
export function emailTemplate(title: string, rows: [string, string][]) {
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const rowsHtml = rows
    .filter(([, v]) => v && v.trim() !== "")
    .map(
      ([k, v]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #eef0f6;font-weight:700;color:#0D1F5C;white-space:nowrap;vertical-align:top;">${esc(k)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #eef0f6;color:#334155;">${esc(v).replace(/\n/g, "<br/>")}</td>
      </tr>`
    )
    .join("");

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#f4f6fb;padding:24px;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6e9f2;">
      <div style="background:linear-gradient(135deg,#1B3FAE,#0D1F5C);padding:24px;">
        <p style="margin:0;color:#F0C24B;font-size:12px;font-weight:700;letter-spacing:3px;text-transform:uppercase;">Mable Logistics LLC</p>
        <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px;">${esc(title)}</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">${rowsHtml}</table>
      <div style="padding:16px 24px;background:#f8f9fc;color:#94a3b8;font-size:12px;">
        Sent from the Mable Logistics website · ${new Date().toLocaleString("en-US", { timeZone: "America/Chicago" })} CT
      </div>
    </div>
  </div>`;
}
