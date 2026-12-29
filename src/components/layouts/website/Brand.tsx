import Link from "next/link";
import Image from "next/image";
export default function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Mpanzi Agrico — Home">
      <span>
        <Image
          alt=""
          src="/branding/mpanzi-original.webp"
          unoptimized
          loading="eager"
          width={606}
          height={533}
        />
      </span>
    </Link>
  );
}
