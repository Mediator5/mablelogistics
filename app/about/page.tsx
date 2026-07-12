import type { Metadata } from "next";
import Image from "next/image";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMG } from "@/lib/images";
import { ClockIcon, ShieldIcon, HeadsetIcon, MapIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Mable Logistics LLC is a Sugar Land, TX logistics company providing freight transportation, dispatching, logistics management, and courier services regionally and nationally.",
};

const values = [
  {
    icon: ClockIcon,
    title: "Reliability",
    desc: "We commit to timelines we can keep — and we keep them. Your schedule is the backbone of our operation.",
  },
  {
    icon: HeadsetIcon,
    title: "Communication",
    desc: "You'll never chase us for an update. Proactive, direct communication from quote to delivery.",
  },
  {
    icon: ShieldIcon,
    title: "Integrity",
    desc: "Honest pricing, honest timelines, and freight handled the way we'd want ours handled.",
  },
  {
    icon: MapIcon,
    title: "Local Pride",
    desc: "Sugar Land is home. We bring Texas work ethic to every lane we run, regional or national.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="Built on Trust, Driven by Service"
        subtitle="Mable Logistics LLC is a Sugar Land, Texas logistics company moving freight with care, communication, and accountability."
        image={IMG.handshake}
        imageAlt="Business partnership handshake"
      />

      {/* Story */}
      <section className="py-28">
        <div className="container-site grid items-center gap-16 lg:grid-cols-2">
          <Reveal direction="right">
            <span className="section-label">Our Story</span>
            <h2 className="heading-xl">Logistics with a Personal Standard</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-500">
              <p>
                Mable Logistics LLC was founded on a simple belief: shippers
                deserve a logistics partner who answers the phone, tells the
                truth about timelines, and treats every load like it matters.
              </p>
              <p>
                From our home base in Sugar Land, Texas, we&rsquo;ve built a
                service that covers the full journey of your freight —
                transportation, dispatching, logistics management, and courier
                delivery — across regional Texas lanes and national routes.
              </p>
              <p>
                We&rsquo;re big enough to move your freight anywhere in the
                country, and small enough that you&rsquo;ll always know exactly
                who&rsquo;s handling it.
              </p>
            </div>
          </Reveal>

          {/* Photo stack + glance card */}
          <Reveal direction="left" delay={150} className="relative">
            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-card-hover">
              <Image
                src={IMG.freightTruck}
                alt="Mable Logistics freight on the move"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold-light">At a Glance</p>
                <div className="mt-4 grid grid-cols-2 gap-4 text-white">
                  <div>
                    <p className="font-display text-xl font-extrabold">Sugar Land, TX</p>
                    <p className="text-sm text-blue-200">Headquarters</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-extrabold">48 States</p>
                    <p className="text-sm text-blue-200">Coverage</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-extrabold">4 Services</p>
                    <p className="text-sm text-blue-200">Freight · Dispatch · 3PL · Courier</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-extrabold">Same-Day</p>
                    <p className="text-sm text-blue-200">Quote turnaround</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-3xl bg-brand-gold/20" />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-cream py-28">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-label">Our Values</span>
            <h2 className="heading-xl">What We Stand For</h2>
          </Reveal>
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 120} className="h-full">
              <div
                className="group h-full rounded-3xl bg-white p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gold/15 text-brand-gold transition-colors group-hover:bg-brand-gold group-hover:text-brand-navy">
                  <v.icon />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-brand-navy">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{v.desc}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promise band */}
      <section className="py-28">
        <div className="container-site">
          <Reveal className="relative overflow-hidden rounded-3xl">
            <Image
              src={IMG.heroTruck}
              alt=""
              aria-hidden
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-deep/95 to-brand-blue/70" />
            <div className="relative px-8 py-16 text-center sm:px-16">
              <blockquote className="mx-auto max-w-3xl font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                &ldquo;Every shipment carries someone&rsquo;s business on its
                back. We never forget that.&rdquo;
              </blockquote>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.25em] text-brand-gold-light">
                The Mable Logistics Promise
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
