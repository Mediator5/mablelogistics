import Link from "next/link";
import Image from "next/image";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import { IMG } from "@/lib/images";
import {
  TruckIcon,
  HeadsetIcon,
  NetworkIcon,
  PackageIcon,
  MapIcon,
  ClockIcon,
  ShieldIcon,
  CheckIcon,
  ArrowRightIcon,
} from "@/components/Icons";

const services = [
  {
    icon: TruckIcon,
    title: "Freight Transportation",
    desc: "Full truckload and partial freight moved safely and on schedule across regional and national lanes.",
    href: "/services#freight",
    img: IMG.freightTruck,
    alt: "Semi truck hauling freight",
  },
  {
    icon: HeadsetIcon,
    title: "Dispatching",
    desc: "Professional dispatch support that keeps drivers loaded, routes optimized, and paperwork handled.",
    href: "/services#dispatching",
    img: IMG.dispatch,
    alt: "Warehouse stocked with palletized freight",
  },
  {
    icon: NetworkIcon,
    title: "Logistics Management",
    desc: "End-to-end coordination of your supply chain — planning, tracking, and communication in one place.",
    href: "/services#logistics",
    img: IMG.containersAerial,
    alt: "Aerial view of shipping containers",
  },
  {
    icon: PackageIcon,
    title: "Courier Services",
    desc: "Time-critical, smaller shipments delivered with the same care and reliability as full freight.",
    href: "/services#courier",
    img: IMG.courier,
    alt: "Courier delivering packages",
  },
];

const testimonials = [
  {
    quote:
      "Mable Logistics took over our regional lanes and the difference was immediate — pickups on time, updates without asking, zero surprises.",
    name: "Operations Manager",
    org: "Houston-area Distributor",
  },
  {
    quote:
      "As an owner-operator, their dispatch team keeps me loaded and moving. They handle the back-and-forth so I can drive.",
    name: "Owner-Operator",
    org: "Regional Carrier Partner",
  },
  {
    quote:
      "We hand them a deadline and they hit it. That's the whole job, and they do it better than anyone we've used.",
    name: "Supply Chain Lead",
    org: "Texas Manufacturer",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <Image
          src={IMG.heroTruck}
          alt="Semi truck driving on the highway at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-deep/95 via-brand-navy/85 to-brand-blue/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/80 via-transparent to-transparent" />

        <div className="container-site relative py-28">
          <div className="max-w-2xl">
            <span
              className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-brand-gold/50 bg-brand-navy-deep/60 px-5 py-2 text-sm font-semibold text-brand-gold-light backdrop-blur-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-gold" />
              Sugar Land, TX · Regional &amp; National Coverage
            </span>
            <h1
              className="animate-fade-up font-display text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "120ms" }}
            >
              We Move What
              <span className="relative mx-3 inline-block text-brand-gold-light">
                Matters
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                  <path d="M2 9C60 3 140 3 198 9" stroke="#D9A62E" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p
              className="mt-8 max-w-xl animate-fade-up text-xl leading-relaxed text-blue-100"
              style={{ animationDelay: "280ms" }}
            >
              Freight transportation, dispatching, logistics management, and
              courier services — delivered with Texas work ethic and national
              reach.
            </p>
            <div className="mt-10 flex animate-fade-up flex-wrap gap-4" style={{ animationDelay: "440ms" }}>
              <Link href="/quote" className="btn-primary text-lg">
                Get a Free Quote <ArrowRightIcon />
              </Link>
              <Link href="/services" className="btn-secondary text-lg backdrop-blur-sm">
                Explore Services
              </Link>
            </div>

            {/* Trust chips */}
            <div className="mt-14 flex animate-fade-up flex-wrap gap-x-8 gap-y-4" style={{ animationDelay: "600ms" }}>
              {["On-time performance", "24/7 dispatch support", "Fully accountable"].map((t) => (
                <span key={t} className="flex items-center gap-2 text-sm font-semibold text-blue-100">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-brand-navy">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Floating stat card */}
        <div className="absolute bottom-10 right-8 hidden w-72 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md xl:block">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold-light">Live Coverage</p>
          <p className="mt-3 font-display text-4xl font-extrabold text-white">48 States</p>
          <p className="mt-1 text-sm text-blue-200">Regional Texas lanes to coast-to-coast freight</p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-light" />
          </div>
        </div>
      </section>

      {/* ============ STATS STRIP ============ */}
      <section className="relative z-10 -mt-14">
        <div className="container-site">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-100 shadow-card-hover md:grid-cols-4">
            {[
              { value: "48", label: "States Served" },
              { value: "24/7", label: "Dispatch Support" },
              { value: "4", label: "Core Services" },
              { value: "TX", label: "Proudly Sugar Land Based" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 100} direction="none" className="bg-white p-8 text-center">
                <p className="font-display text-4xl font-extrabold text-brand-blue">{s.value}</p>
                <p className="mt-1.5 text-sm font-medium text-slate-500">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="py-28">
        <div className="container-site">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <span className="section-label">What We Do</span>
                <h2 className="heading-xl">Logistics Services You Can Count On</h2>
              </div>
              <Link href="/services" className="btn-outline-blue shrink-0 self-start md:self-auto">
                All Services <ArrowRightIcon />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} className="h-full">
              <Link
                href={s.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 to-transparent" />
                  <span className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold text-brand-navy shadow-lg">
                    <s.icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-brand-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue">
                    Learn more
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY US (photo split) ============ */}
      <section className="bg-brand-cream py-28">
        <div className="container-site grid items-center gap-16 lg:grid-cols-2">
          {/* Photo stack */}
          <Reveal direction="right" className="relative">
            <div className="relative h-[480px] overflow-hidden rounded-3xl shadow-card-hover">
              <Image
                src={IMG.portWorker}
                alt="Logistics professional at a container yard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-64 overflow-hidden rounded-2xl border-4 border-white shadow-card-hover sm:block lg:-right-8">
              <div className="relative h-40">
                <Image
                  src={IMG.warehouse}
                  alt="Warehouse aisle with stocked shelves"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -left-4 -top-6 rounded-2xl bg-brand-navy px-7 py-5 text-white shadow-card-hover lg:-left-8">
              <p className="font-display text-3xl font-extrabold text-brand-gold-light">100%</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">Commitment to On-Time</p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={150}>
            <span className="section-label">Why Mable Logistics</span>
            <h2 className="heading-xl">A Partner, Not Just a Carrier</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-500">
              Big-network capability with small-team accountability. Direct
              communication, honest timelines, and a team that treats every load
              like it matters — because it does.
            </p>
            <div className="mt-10 space-y-7">
              {[
                {
                  icon: ClockIcon,
                  title: "On-Time, Every Time",
                  desc: "Routes and schedules planned around your delivery windows, not ours.",
                },
                {
                  icon: ShieldIcon,
                  title: "Cargo Handled with Care",
                  desc: "Tracked, secured, and treated like our own from pickup to proof of delivery.",
                },
                {
                  icon: MapIcon,
                  title: "Regional & National Reach",
                  desc: "Across Texas or across the country — our network keeps freight moving.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-brand-navy">{item.title}</h3>
                    <p className="mt-1 text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-outline-blue mt-10">
              More About Us <ArrowRightIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="relative overflow-hidden bg-brand-navy-deep py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(30deg, transparent 48%, #fff 48%, #fff 52%, transparent 52%)",
            backgroundSize: "70px 70px",
          }}
        />
        <div className="container-site relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-label">Simple Process</span>
            <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
              From Quote to Delivered in 3 Steps
            </h2>
          </Reveal>
          <div className="relative mt-16 grid gap-10 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-white/20 md:block" />
            {[
              {
                step: "01",
                title: "Request a Quote",
                desc: "Tell us what you're shipping, where it's going, and when. We respond fast with honest pricing.",
              },
              {
                step: "02",
                title: "We Plan & Dispatch",
                desc: "The right equipment, an optimized route, and proactive updates from pickup onward.",
              },
              {
                step: "03",
                title: "Delivered & Confirmed",
                desc: "On schedule, with proof of delivery. No surprises, no chasing updates.",
              },
            ].map((item, i) => (
              <Reveal key={item.step} delay={i * 150} className="relative text-center">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gold to-brand-gold-light font-display text-xl font-extrabold text-brand-navy shadow-lg">
                  {item.step}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-blue-200">{item.desc}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300} className="mt-16 text-center">
            <Link href="/quote" className="btn-primary text-lg">
              Start Your Quote <ArrowRightIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-28">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="section-label">What Clients Say</span>
            <h2 className="heading-xl">Trusted on Every Lane</h2>
          </Reveal>
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.quote} delay={i * 130} className="h-full">
              <figure
                className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-8 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <div className="flex gap-1 text-brand-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 leading-relaxed text-slate-600">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-slate-100 pt-5">
                  <p className="font-display font-bold text-brand-navy">{t.name}</p>
                  <p className="text-sm text-slate-400">{t.org}</p>
                </figcaption>
              </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
