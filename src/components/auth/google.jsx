"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { postAccount, messageFor } from "@/lib/account";
import { apiUrl } from "@/lib/api";

const errors = {
  setup: "Google sign-in needs server credentials. Use email for now.",
  cancelled: "Google sign-in cancelled.",
  state: "Google sign-in expired. Please try again.",
  existing: "Sign in with your password first, then choose Link Google in your account menu.",
  blocked: "This account has been suspended.",
  conflict: "That Google account is already connected.",
  mismatch: "Choose the Google account with the same email as your CareSync account.",
  identity: "Choose a Google account with a verified email.",
};

export function GoogleNotice() {
  const path = usePathname();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const key = params.get("google");
    if (key) toast.error(Object.hasOwn(errors, key) ? errors[key] : "Google sign-in failed. Please try again.");
    if (params.get("linked") === "1") toast.success("Google account linked.");
    if (key || params.has("linked")) {
      params.delete("google");
      params.delete("linked");
      window.history.replaceState(null, "", path + (params.size ? "?" + params : ""));
    }
  }, [path]);
  return null;
}

export function GoogleButton() {
  return (
    <div className="mt-5 grid gap-4 text-center">
      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" />
      </div>
      <a className="rounded-full border border-slate-300 bg-white px-3 py-3 text-sm font-bold hover:bg-teal-50"
        href={apiUrl + "/auth/google"}>Continue with Google</a>
      <p className="text-xs text-slate-600">New Google accounts start as patients.</p>
    </div>
  );
}

export function LinkGoogle() {
  const [busy, setBusy] = useState(false);
  async function link() {
    setBusy(true);
    try {
      const { url } = await postAccount("google/link");
      window.location.assign(url);
    } catch (err) {
      toast.error(messageFor(err));
      setBusy(false);
    }
  }
  return <button disabled={busy} className="rounded-lg p-3 text-left hover:bg-teal-50" onClick={link}>
    {busy ? "Connecting…" : "Link Google"}
  </button>;
}
