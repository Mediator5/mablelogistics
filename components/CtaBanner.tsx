import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";
import { IMG } from "@/lib/images";
import { ArrowRightIcon } from "./Icons";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-24">
      <Image
        src={IMG.containersAerial}
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-deep/95 via-brand-blue-dark/90 to-brand-blue/80" />
      <div className="container-site relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Ready to move your freight?
          </h2>
          <p className="mt-3 max-w-xl text-lg text-blue-100">
            Get a fast, no-obligation quote from our team. Regional and national
            coverage, dependable timelines.
          </p>
        </Reveal>
        <Reveal delay={180} direction="left" className="shrink-0">
          <Link href="/quote" className="btn-primary text-lg">
            Request a Quote <ArrowRightIcon />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
