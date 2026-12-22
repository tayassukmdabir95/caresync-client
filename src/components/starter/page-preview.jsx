import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PagePreview({ section, title, description }) {
  return (
    <section className="rounded-3xl border border-border bg-white p-7 sm:p-12">
      <p className="text-xs font-bold tracking-widest text-primary uppercase">{section} · Planned page</p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-4 text-lg text-slate-600">{description}</p>
      <p className="mt-3 text-sm text-slate-500">This preview has no live data or account actions yet.</p>
      <Button asChild className="mt-8">
        <Link href="/"><ArrowLeft size={16} /> Back to workspace</Link>
      </Button>
    </section>
  );
}
