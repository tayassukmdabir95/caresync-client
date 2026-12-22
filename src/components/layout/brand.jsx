import Image from "next/image";
import Link from "next/link";
import mark from "@/app/icon.svg";

export default function Brand({ inverse = false }) {
  return (
    <Link href="/" aria-label="CareSync home" className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-[-0.06em]">
      <Image src={mark} alt="" width={40} height={40} unoptimized />
      <span>Care<span className={inverse ? "text-lime-200" : "text-primary"}>Sync</span></span>
    </Link>
  );
}
