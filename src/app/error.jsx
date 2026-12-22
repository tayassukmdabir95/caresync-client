"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }) {
  return <div><p className="mb-4">This page could not load.</p><Button onClick={reset}>Retry</Button></div>;
}
