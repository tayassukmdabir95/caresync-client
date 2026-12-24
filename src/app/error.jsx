"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }) {
  return <div role="alert" className="rounded-3xl border bg-white p-8"><h1 className="mb-2 text-2xl font-extrabold">This page could not load.</h1><p className="mb-4 text-slate-600">Check your connection and try again.</p><Button onClick={reset}>Retry</Button></div>;
}
