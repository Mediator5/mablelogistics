import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMG } from "@/lib/images";
import { MapIcon, ClockIcon, ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Mable Logistics LLC in Sugar Land, TX. Send us a message about freight transportation, dispatching, logistics management, or courier services.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Let's Talk Logistics"
        subtitle="Questions about a shipment, our services, or working together? Send us a message — we respond quickly."
        image={IMG.meeting}
        imageAlt="Team ready to help with logistics questions"
      />

      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Reveal direction="right">
            <h2 className="heading-lg">Get in Touch</h2>
            <p className="mt-4 text-lg text-slate-500">
              Every message goes straight to our team. For shipment pricing, the
              fastest route is our quote form.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <MapIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-brand-navy">Our Office</h3>
                  <address className="mt-1 text-sm not-italic leading-relaxed text-slate-500">
                    15500 Voss Rd, Suite 200 PMB 1070<br />
                    Sugar Land, TX 77498-4601
                  </address>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold">
                  <ClockIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-brand-navy">Response Time</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    We typically respond within one business day — often much
                    faster during business hours.
                  </p>
                </div>
              </div>

              <Link
                href="/quote"
                className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-brand-blue to-brand-navy p-6 text-white transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <h3 className="font-display font-bold">Need shipment pricing?</h3>
                  <p className="mt-1 text-sm text-blue-200">Use the quote form for the fastest turnaround.</p>
                </div>
                <ArrowRightIcon className="h-6 w-6 shrink-0 text-brand-gold-light" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
