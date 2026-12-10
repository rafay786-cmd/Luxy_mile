import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Luxy Miles home">
      <Image src="/luxy-miles-logo-light-bg.svg" alt="" width={571} height={120} loading="eager" unoptimized />
    </Link>
  );
}
