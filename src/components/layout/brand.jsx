import Link from "next/link";
import { Activity } from "lucide-react";

export default function Brand() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight">
      <span className="rounded-xl bg-primary p-2 text-lime-200"><Activity aria-hidden="true" /></span>
      <span>Care<span className="text-primary">Sync</span></span>
    </Link>
  );
}
