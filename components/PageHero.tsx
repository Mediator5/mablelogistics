import Image from "next/image";

type Props = {
  label: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt?: string;
};

export default function PageHero({ label, title, subtitle, image, imageAlt = "" }: Props) {
  return (
    <section className="relative overflow-hidden py-28">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy-deep/90 via-brand-navy/85 to-brand-blue-dark/80" />
      <div className="container-site relative text-center">
        <span className="section-label animate-fade-up">{label}</span>
        <h1
          className="animate-fade-up font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "120ms" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-blue-100"
            style={{ animationDelay: "260ms" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
