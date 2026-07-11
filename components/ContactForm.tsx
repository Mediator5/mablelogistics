"use client";

import { useState } from "react";
import { CheckIcon } from "./Icons";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Request failed");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-card">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h2 className="mt-6 font-display text-2xl font-bold text-brand-navy">Message Sent!</h2>
        <p className="mx-auto mt-3 max-w-md text-slate-500">
          Thanks for reaching out. A member of our team will get back to you as
          soon as possible.
        </p>
        <button onClick={() => setStatus("idle")} className="btn-outline-blue mt-8">
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-card sm:p-10">
      {/* Honeypot — hidden from real users */}
      <input type="text" name="company_website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="input-label">Full Name *</label>
          <input id="c-name" name="name" className="input-field" placeholder="Your name" required />
        </div>
        <div>
          <label htmlFor="c-email" className="input-label">Email *</label>
          <input id="c-email" name="email" type="email" className="input-field" placeholder="you@company.com" required />
        </div>
        <div>
          <label htmlFor="c-phone" className="input-label">Phone</label>
          <input id="c-phone" name="phone" type="tel" className="input-field" placeholder="(555) 555-5555" />
        </div>
        <div>
          <label htmlFor="c-subject" className="input-label">Subject</label>
          <select id="c-subject" name="subject" className="input-field" defaultValue="General inquiry">
            <option>General inquiry</option>
            <option>Freight Transportation</option>
            <option>Dispatching</option>
            <option>Logistics Management</option>
            <option>Courier Services</option>
            <option>Partnership / Carrier</option>
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="c-message" className="input-label">Message *</label>
        <textarea id="c-message" name="message" rows={5} className="input-field resize-none" placeholder="How can we help?" required />
      </div>

      {status === "error" && (
        <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
