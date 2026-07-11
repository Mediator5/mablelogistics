import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy-deep text-slate-300">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="inline-block" aria-label="Mable Logistics LLC — Home">
            <span className="font-display text-2xl font-extrabold tracking-tight text-white">
              Mable
            </span>
            <span className="mt-1.5 block text-[0.65rem] font-bold uppercase tracking-[0.35em] text-brand-gold">
              Logistics LLC
            </span>
          </Link>
          <span className="mt-5 block h-1 w-12 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-light" />
          <p className="mt-5 text-sm leading-relaxed text-slate-400">
            Reliable freight transportation, dispatching, logistics management,
            and courier services — moving your business forward, regionally and
            nationally.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-brand-gold">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="transition-colors hover:text-brand-gold-light">Home</Link></li>
            <li><Link href="/services" className="transition-colors hover:text-brand-gold-light">Services</Link></li>
            <li><Link href="/about" className="transition-colors hover:text-brand-gold-light">About Us</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-brand-gold-light">Contact</Link></li>
            <li><Link href="/quote" className="transition-colors hover:text-brand-gold-light">Request a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-brand-gold">
            Services
          </h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/services#freight" className="transition-colors hover:text-brand-gold-light">Freight Transportation</Link></li>
            <li><Link href="/services#dispatching" className="transition-colors hover:text-brand-gold-light">Dispatching</Link></li>
            <li><Link href="/services#logistics" className="transition-colors hover:text-brand-gold-light">Logistics Management</Link></li>
            <li><Link href="/services#courier" className="transition-colors hover:text-brand-gold-light">Courier Services</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-brand-gold">
            Visit Us
          </h3>
          <address className="text-sm not-italic leading-relaxed text-slate-400">
            Mable Logistics LLC<br />
            15500 Voss Rd<br />
            Suite 200 PMB 1070<br />
            Sugar Land, TX 77498-4601
          </address>
          <Link
            href="/quote"
            className="mt-6 inline-block rounded-full bg-brand-gold px-6 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-gold-light"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {year} Mable Logistics LLC. All rights reserved.</p>
          <p>Serving Texas &amp; the Nation from Sugar Land, TX</p>
        </div>
      </div>
    </footer>
  );
}
