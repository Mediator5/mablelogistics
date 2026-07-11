"use client";

import { useState } from "react";
import { CheckIcon, ArrowRightIcon } from "./Icons";

const SERVICES = [
  "Freight Transportation",
  "Dispatching",
  "Logistics Management",
  "Courier Services",
];

type FormData = {
  service: string;
  pickup: string;
  delivery: string;
  date: string;
  freightType: string;
  weight: string;
  dimensions: string;
  details: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  company_website: string; // honeypot
};

const initialData: FormData = {
  service: "",
  pickup: "",
  delivery: "",
  date: "",
  freightType: "",
  weight: "",
  dimensions: "",
  details: "",
  name: "",
  company: "",
  email: "",
  phone: "",
  company_website: "",
};

const steps = ["Service", "Shipment", "Contact"];

export default function QuoteForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setData((d) => ({ ...d, [field]: e.target.value }));

  const canNext =
    step === 0
      ? data.service !== ""
      : step === 1
      ? data.pickup.trim() !== "" && data.delivery.trim() !== ""
      : data.name.trim() !== "" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canNext || status === "sending") return;
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Request failed");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-card sm:p-14">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h2 className="mt-6 font-display text-2xl font-bold text-brand-navy">
          Quote Request Received!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-slate-500">
          Thank you, {data.name.split(" ")[0]}. Our team will review your
          shipment details and get back to you shortly with pricing and next
          steps.
        </p>
        <button
          onClick={() => {
            setData(initialData);
            setStep(0);
            setStatus("idle");
          }}
          className="btn-outline-blue mt-8"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-card sm:p-10">
      {/* Progress */}
      <div className="mb-10 flex items-center">
        {steps.map((label, i) => (
          <div key={label} className={`flex items-center ${i < steps.length - 1 ? "flex-1" : ""}`}>
            <button
              type="button"
              onClick={() => i < step && setStep(i)}
              className="flex items-center gap-2.5"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                  i < step
                    ? "bg-brand-gold text-brand-navy"
                    : i === step
                    ? "bg-brand-blue text-white"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {i < step ? <CheckIcon className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={`hidden text-sm font-semibold sm:block ${
                  i <= step ? "text-brand-navy" : "text-slate-400"
                }`}
              >
                {label}
              </span>
            </button>
            {i < steps.length - 1 && (
              <span
                className={`mx-3 h-0.5 flex-1 rounded ${i < step ? "bg-brand-gold" : "bg-slate-100"}`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        name="company_website"
        value={data.company_website}
        onChange={set("company_website")}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {/* Step 1: Service */}
      {step === 0 && (
        <fieldset>
          <legend className="mb-5 font-display text-xl font-bold text-brand-navy">
            What service do you need?
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <label
                key={s}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-5 transition-all ${
                  data.service === s
                    ? "border-brand-blue bg-brand-blue/5"
                    : "border-slate-100 hover:border-slate-200"
                }`}
              >
                <input
                  type="radio"
                  name="service"
                  value={s}
                  checked={data.service === s}
                  onChange={set("service")}
                  className="h-4 w-4 accent-brand-blue"
                />
                <span className="font-semibold text-brand-navy">{s}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* Step 2: Shipment */}
      {step === 1 && (
        <fieldset className="space-y-5">
          <legend className="mb-5 font-display text-xl font-bold text-brand-navy">
            Tell us about the shipment
          </legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="pickup" className="input-label">Pickup Location *</label>
              <input id="pickup" className="input-field" placeholder="City, State or ZIP" value={data.pickup} onChange={set("pickup")} required />
            </div>
            <div>
              <label htmlFor="delivery" className="input-label">Delivery Location *</label>
              <input id="delivery" className="input-field" placeholder="City, State or ZIP" value={data.delivery} onChange={set("delivery")} required />
            </div>
            <div>
              <label htmlFor="date" className="input-label">Preferred Pickup Date</label>
              <input id="date" type="date" className="input-field" value={data.date} onChange={set("date")} />
            </div>
            <div>
              <label htmlFor="freightType" className="input-label">Freight Type</label>
              <select id="freightType" className="input-field" value={data.freightType} onChange={set("freightType")}>
                <option value="">Select (optional)</option>
                <option>Palletized freight</option>
                <option>Boxes / parcels</option>
                <option>Machinery / equipment</option>
                <option>Documents</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="weight" className="input-label">Approx. Weight</label>
              <input id="weight" className="input-field" placeholder="e.g. 2,500 lbs" value={data.weight} onChange={set("weight")} />
            </div>
            <div>
              <label htmlFor="dimensions" className="input-label">Dimensions / Pallet Count</label>
              <input id="dimensions" className="input-field" placeholder="e.g. 4 pallets, 48x40x60 in" value={data.dimensions} onChange={set("dimensions")} />
            </div>
          </div>
          <div>
            <label htmlFor="details" className="input-label">Additional Details</label>
            <textarea id="details" rows={3} className="input-field resize-none" placeholder="Anything else we should know? Liftgate needed, delivery deadline, special handling…" value={data.details} onChange={set("details")} />
          </div>
        </fieldset>
      )}

      {/* Step 3: Contact */}
      {step === 2 && (
        <fieldset className="space-y-5">
          <legend className="mb-5 font-display text-xl font-bold text-brand-navy">
            How can we reach you?
          </legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="input-label">Full Name *</label>
              <input id="name" className="input-field" placeholder="Your name" value={data.name} onChange={set("name")} required />
            </div>
            <div>
              <label htmlFor="company" className="input-label">Company</label>
              <input id="company" className="input-field" placeholder="Company name (optional)" value={data.company} onChange={set("company")} />
            </div>
            <div>
              <label htmlFor="email" className="input-label">Email *</label>
              <input id="email" type="email" className="input-field" placeholder="you@company.com" value={data.email} onChange={set("email")} required />
            </div>
            <div>
              <label htmlFor="phone" className="input-label">Phone</label>
              <input id="phone" type="tel" className="input-field" placeholder="(555) 555-5555" value={data.phone} onChange={set("phone")} />
            </div>
          </div>

          {/* Summary */}
          <div className="rounded-2xl bg-brand-cream p-5 text-sm">
            <p className="font-bold text-brand-navy">Request summary</p>
            <p className="mt-1 text-slate-600">
              {data.service} · {data.pickup} → {data.delivery}
              {data.date && ` · Pickup ${data.date}`}
            </p>
          </div>
        </fieldset>
      )}

      {status === "error" && (
        <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">
          {errorMsg}
        </p>
      )}

      {/* Nav buttons */}
      <div className="mt-9 flex items-center justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="font-semibold text-slate-500 transition-colors hover:text-brand-navy"
          >
            &larr; Back
          </button>
        ) : (
          <span />
        )}

        {step < steps.length - 1 ? (
          <button
            type="button"
            disabled={!canNext}
            onClick={() => setStep(step + 1)}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue <ArrowRightIcon />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!canNext || status === "sending"}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            {status === "sending" ? "Sending…" : "Submit Quote Request"}
          </button>
        )}
      </div>
    </form>
  );
}
