import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CtaBanner from "@/components/CtaBanner";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IMG } from "@/lib/images";
import {
  TruckIcon,
  HeadsetIcon,
  NetworkIcon,
  PackageIcon,
  CheckIcon,
  ArrowRightIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Freight transportation, dispatching, logistics management, and courier services — regional and national coverage from Sugar Land, TX.",
};

const services = [
  {
    id: "freight",
    icon: TruckIcon,
    title: "Freight Transportation",
    tagline: "Regional & national freight, moved right.",
    desc: "From single pallets to full truckloads, we transport freight across Texas and throughout the United States. Every load is planned around your delivery window, secured properly, and tracked from pickup to proof of delivery.",
    points: [
      "Full truckload (FTL) and partial shipments",
      "Regional Texas lanes and national coverage",
      "Route planning built around your deadlines",
      "Load tracking and proactive status updates",
    ],
    img: IMG.freightTruck,
    alt: "Semi truck hauling freight on the highway",
  },
  {
    id: "dispatching",
    icon: HeadsetIcon,
    title: "Dispatching",
    tagline: "Keep trucks loaded and drivers moving.",
    desc: "Our dispatch team handles the coordination that keeps freight operations running — load assignments, route optimization, broker communication, and the paperwork that comes with it. Owner-operators and small fleets stay focused on driving while we handle the rest.",
    points: [
      "Load sourcing and assignment",
      "Route and schedule optimization",
      "Broker and shipper communication",
      "Documentation and paperwork support",
    ],
    img: IMG.dispatch,
    alt: "Warehouse stocked with palletized freight",
  },
  {
    id: "logistics",
    icon: NetworkIcon,
    title: "Logistics Management",
    tagline: "Your supply chain, coordinated end to end.",
    desc: "We manage the moving pieces of your supply chain so you don't have to — carrier coordination, shipment scheduling, tracking, and communication in one accountable relationship. One point of contact, full visibility.",
    points: [
      "End-to-end shipment coordination",
      "Carrier selection and management",
      "Scheduling and capacity planning",
      "Single point of contact and reporting",
    ],
    img: IMG.containersAerial,
    alt: "Aerial view of a container terminal",
  },
  {
    id: "courier",
    icon: PackageIcon,
    title: "Courier Services",
    tagline: "Time-critical deliveries, handled with care.",
    desc: "Not everything ships on a 53-foot trailer. For documents, parts, and smaller time-sensitive shipments, our courier service delivers speed and reliability with door-to-door accountability.",
    points: [
      "Same-day and scheduled deliveries",
      "Documents, parts, and small freight",
      "Door-to-door with delivery confirmation",
      "Regional coverage from Sugar Land, TX",
    ],
    img: IMG.courier,
    alt: "Courier delivering packages to a customer",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Our Services"
        title="Complete Logistics, One Partner"
        subtitle="Four services that cover the full journey of your freight — from dispatch to doorstep, regionally and nationally."
        image={IMG.portWorker}
        imageAlt="Logistics operations at a container yard"
      />

      {/* Service sections */}
      <section className="py-24">
        <div className="container-site space-y-28">
          {services.map((s, i) => (
            <div
              key={s.id}
              id={s.id}
              className={`grid scroll-mt-28 items-center gap-14 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Photo */}
              <Reveal direction={i % 2 === 1 ? "left" : "right"} className="relative">
                <div className="relative h-[380px] overflow-hidden rounded-3xl shadow-card-hover">
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 to-transparent" />
                  <span className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gold text-brand-navy shadow-lg">
                    <s.icon className="h-7 w-7" />
                  </span>
                </div>
                <div
                  className={`absolute -bottom-5 -z-10 h-full w-full rounded-3xl bg-brand-gold/15 ${
                    i % 2 === 1 ? "-right-5" : "-left-5"
                  }`}
                />
              </Reveal>

              {/* Copy */}
              <Reveal delay={150}>
                <span className="section-label">{`0${i + 1}`}</span>
                <h2 className="heading-lg">{s.title}</h2>
                <p className="mt-2 font-semibold text-brand-gold">{s.tagline}</p>
                <p className="mt-5 text-lg leading-relaxed text-slate-500">{s.desc}</p>
                <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gold/20 text-brand-gold">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span className="text-sm text-slate-600">{p}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/quote" className="btn-outline-blue mt-8">
                  Get a Quote <ArrowRightIcon />
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage */}
      <section className="bg-brand-cream py-24">
        <div className="container-site text-center">
          <Reveal>
            <span className="section-label">Coverage</span>
            <h2 className="heading-lg">Regional Roots. National Reach.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
              Headquartered in Sugar Land, Texas, we run regional lanes across the
              Gulf Coast and Texas Triangle — and move freight coast to coast
              through our national network.
            </p>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            <Reveal delay={100} className="rounded-3xl bg-white p-9 text-left shadow-card">
              <p className="font-display text-5xl font-extrabold text-brand-blue/15">01</p>
              <h3 className="mt-2 font-display text-xl font-bold text-brand-navy">Regional</h3>
              <p className="mt-2 text-slate-500">
                Texas, Gulf Coast, and surrounding states — fast turnarounds on
                the lanes we know best.
              </p>
            </Reveal>
            <Reveal delay={220} className="rounded-3xl bg-white p-9 text-left shadow-card">
              <p className="font-display text-5xl font-extrabold text-brand-gold/25">02</p>
              <h3 className="mt-2 font-display text-xl font-bold text-brand-navy">National</h3>
              <p className="mt-2 text-slate-500">
                Coast-to-coast freight coverage across the continental United
                States.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
