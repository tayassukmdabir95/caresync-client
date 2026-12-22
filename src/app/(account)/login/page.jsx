"use client";
import { GoogleButton } from "@/components/auth/google";
import Link from "next/link";
import { useState } from "react";
import AuthFrame from "@/components/auth/auth-frame";
import PasswordField from "@/components/auth/password-field";
import { useSession } from "@/providers/session";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { messageFor } from "@/lib/account";

export default function Login() {
  const { login, user } = useSession();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      await login(data);
    } catch (err) {
      setError(messageFor(err));
      setBusy(false);
    }
  }
  if (user) return <AuthFrame title="You’re signed in" intro={user.email}>
    <Button asChild><Link href={"/dashboard/" + user.role}>Go to dashboard</Link></Button>
  </AuthFrame>;
  return (
    <AuthFrame title="Welcome back" intro="Sign in to your CareSync account.">
      <form className="grid gap-5" onSubmit={submit}>
        <Field label="Email" type="email" name="email" required autoComplete="email" />
        <PasswordField />
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <Button disabled={busy} className="min-h-12">{busy ? "Signing in…" : "Sign in"}</Button>
      </form>
      <GoogleButton />
      <p className="mt-6 text-center text-sm">New to CareSync? <Link href="/register" className="font-bold text-primary">Create an account</Link></p>
    </AuthFrame>
  );
}
