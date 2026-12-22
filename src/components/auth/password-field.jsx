"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Field } from "@/components/ui/field";

export default function PasswordField({ create = false }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Field label="Password" name="password" required className="pr-12" type={visible ? "text" : "password"}
        autoComplete={create ? "new-password" : "current-password"} maxLength={128}
        hint={create ? "At least 6 characters, including uppercase and lowercase letters." : undefined} />
      <button type="button" className="absolute right-2 top-9 rounded-lg p-2 text-slate-600"
        onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>
        {visible ? <EyeOff size={19} /> : <Eye size={19} />}
      </button>
    </div>
  );
}
