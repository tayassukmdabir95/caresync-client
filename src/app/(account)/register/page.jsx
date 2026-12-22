"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import AuthFrame from "@/components/auth/auth-frame";
import PasswordField from "@/components/auth/password-field";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { postAccount, messageFor } from "@/lib/account";

export default function Register() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,128}$/.test(data.password)) {
      return setError("Use at least 6 characters with uppercase and lowercase letters.");
    }
    setBusy(true);
    setError("");
    try {
      await postAccount("register", data);
      toast.success("Account created. Sign in to continue.");
      router.replace("/login");
    } catch (err) {
      setError(messageFor(err));
      setBusy(false);
    }
  }
  return (
    <AuthFrame title="Create an account" intro="Choose how you’ll use CareSync.">
      <form onSubmit={submit} className="grid gap-4">
        <fieldset className="grid grid-cols-2 gap-2">
          <legend className="sr-only">Account type</legend>
          {["patient", "operator"].map(role => (
            <label key={role} className="flex cursor-pointer items-center gap-2 rounded-xl border border-border p-3 text-sm font-bold has-checked:border-primary has-checked:bg-teal-50">
              <input type="radio" name="role" value={role} defaultChecked={role === "patient"} className="accent-primary" />
              {role === "patient" ? "Patient" : "Doctor / Operator"}
            </label>
          ))}
        </fieldset>
        <Field label="Full name" name="name" autoComplete="name" minLength={2} maxLength={80} required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Profile image URL" name="photoURL" type="url" placeholder="https://…" required />
        <PasswordField create />
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <Button disabled={busy} className="min-h-12">{busy ? "Creating…" : "Create account"}</Button>
      </form>
      <p className="mt-5 text-center text-sm">Already registered? <Link className="font-bold text-primary" href="/login">Sign in</Link></p>
    </AuthFrame>
  );
}
