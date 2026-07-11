import Link from "next/link";
import Image from "next/image";

/** Company logo (/public/logo.png) — sized to fit neatly within the header. */
export default function Logo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center"
      aria-label="Mable Logistics LLC — Home"
    >
      <Image
        src="/logo.png"
        alt="Mable Logistics LLC logo"
        width={80}
        height={76}
        className="h-16 w-auto sm:h-20"
        priority
      />
    </Link>
  );
}
