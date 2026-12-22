import { useId } from "react";
import { cn } from "@/lib/utils";

export function Field({ label, hint, error, as: Control = "input", id, className, children, ...props }) {
  const fallback = useId();
  const name = id || fallback;
  return (
    <div className="grid gap-2 text-sm">
      <label className="font-semibold" htmlFor={name}>{label}</label>
      <Control {...props} id={name} className={cn("field-control", className)}
        aria-invalid={!!error} aria-describedby={error || hint ? name + "-note" : undefined}>
        {children}
      </Control>
      {(error || hint) && (
        <p id={name + "-note"} role={error ? "alert" : undefined}
          className={error ? "text-rose-700" : "text-slate-600"}>{error || hint}</p>
      )}
    </div>
  );
}
