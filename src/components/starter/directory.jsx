"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import pages from "@/config/pages.json";
import { cn } from "@/lib/utils";

export default function Directory() {
  const [group, setGroup] = useState("Public");
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold tracking-tight">Page directory</h2>
      <div className="my-5 flex flex-wrap gap-2">
        {Object.keys(pages).map((key) => (
          <button key={key} aria-pressed={key === group} onClick={() => setGroup(key)}
            className={cn("rounded-full border px-4 py-2 text-sm font-medium transition",
              key === group ? "border-primary bg-primary text-white" : "border-border bg-white hover:border-teal-600")}>
            {key}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pages[group].map(({ href, title }) => (
          <Link href={href} prefetch={false} key={href}
            className="group flex items-center justify-between gap-2 rounded-2xl border border-border bg-white p-5 transition hover:border-teal-600">
            <div className="min-w-0">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1.5 font-mono text-xs break-all text-slate-500">{href}</p>
            </div>
            <ArrowUpRight className="shrink-0 text-primary transition group-hover:-translate-y-1" size={19} />
          </Link>
        ))}
      </div>
    </section>
  );
}
