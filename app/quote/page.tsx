import type { Metadata } from "next";
import Image from "next/image";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import { IMG } from "@/lib/images";
import { ClockIcon, ShieldIcon, HeadsetIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a fast, free freight quote from Mable Logistics LLC — freight transportation, dispatching, logistics management, and courier services.",
};

const perks = [
  { icon: ClockIcon, text: "Fast quote turnaround" },
  { icon: ShieldIcon, text: "No-obligation pricing" },
  { icon: HeadsetIcon, text: "Direct answers from a real dispatcher" },
];

export default function QuotePage() {
  return (
    <section className="bg-brand-cream py-16 sm:py-20">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal direction="right" className="lg:pt-8">
          <span className="section-label">Free Quote</span>
          <h1 className="heading-xl">Get Your Shipment Moving</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-500">
            Tell us about your freight in three quick steps. We&rsquo;ll review
            the details and come back with honest pricing and a realistic
            timeline — usually the same business day.
          </p>
          <ul className="mt-8 space-y-4">
            {perks.map((p) => (
              <li key={p.text} className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-gold/15 text-brand-gold">
                  <p.icon className="h-5 w-5" />
                </span>
                <span className="font-semibold text-brand-navy">{p.text}</span>
              </li>
            ))}
          </ul>

          <div className="relative mt-10 h-56 overflow-hidden rounded-3xl shadow-card">
            <Image
              src={IMG.heroTruck}
              alt="Freight truck on the highway"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/80 to-transparent" />
            <p className="absolute bottom-4 left-5 right-5 font-display font-bold text-white">
              Regional &amp; national lanes, one trusted partner.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-brand-blue/10 bg-white p-6">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Prefer to write?</p>
            <p className="mt-2 text-slate-500">
              Use our <a href="/contact" className="font-semibold text-brand-blue hover:underline">contact form</a> for
              general questions — we route every inquiry straight to our team.
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal delay={150}>
            <QuoteForm />
          </Reveal>

          {/* FAQ */}
          <Reveal className="mt-10">
            <h2 className="font-display text-xl font-bold text-brand-navy">Common Questions</h2>
            <div className="mt-4 space-y-3">
              {[
                {
                  q: "How fast will I get my quote?",
                  a: "Most quote requests are answered the same business day. Complex or multi-stop shipments may take slightly longer while we confirm capacity and pricing.",
                },
                {
                  q: "What areas do you cover?",
                  a: "We run regional lanes across Texas and the Gulf Coast, plus national coverage across the continental United States.",
                },
                {
                  q: "What if I don't know my exact freight details yet?",
                  a: "No problem — fill in what you know. Pickup, delivery, and a rough idea of the freight are enough for us to start a conversation.",
                },
                {
                  q: "Is the quote binding?",
                  a: "Quotes are no-obligation. You'll get honest pricing and a realistic timeline, and the decision is always yours.",
                },
              ].map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-card open:shadow-card-hover"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-brand-navy [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="ml-4 shrink-0 text-brand-gold transition-transform group-open:rotate-45">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
