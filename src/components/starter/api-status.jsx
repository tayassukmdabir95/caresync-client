"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";

export default function ApiStatus() {
  const [status, setStatus] = useState("Checking API…");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    let active = true;
    api("/health", { signal: controller.signal })
      .then((data) => {
        if (active) setStatus(data.ok && data.service === "caresync-api" ? "API connected" : "Unexpected API");
      })
      .catch(() => { if (active) setStatus("API offline"); })
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  return (
    <section className="monitor relative isolate overflow-hidden rounded-3xl p-6 text-white md:p-7">
      <p className="text-xs font-bold tracking-[0.18em] text-teal-100">EXPRESS SERVER</p>
      <p role="status" className="mt-2 text-2xl font-semibold tracking-tight">{status}</p>
      <Button variant="light" className="mt-6" onClick={() => {
        setStatus("Checking API…");
        setAttempt((n) => n + 1);
      }}>
        <RefreshCw size={14} /> Check again
      </Button>
      <svg aria-hidden="true" viewBox="0 0 190 120" className="absolute right-0 bottom-5 -z-10 w-[45%] text-lime-200">
        <path d="M0 73H40L55 50 68 86 90 10 110 106 133 54 145 73H190" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
      </svg>
    </section>
  );
}
