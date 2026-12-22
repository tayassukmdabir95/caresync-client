"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export default function ControlPreview() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  function close() {
    setError("");
    setOpen(false);
  }
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.elements.city.value.trim()) return setError("Enter a city to continue.");
    toast.success("Preview complete. No data was saved.");
    form.reset();
    close();
  }
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}
        className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
        <SlidersHorizontal size={16} /> Preview controls
      </button>
      <Dialog title="Consultation preferences" open={open} onClose={close}>
        <form noValidate onSubmit={submit} className="grid gap-5">
          <Field label="City" placeholder="Dhaka" name="city" required error={error} onChange={() => setError("")} />
          <Field label="Consultation mode" as="select" name="mode">
            <option>In person</option><option>Online</option>
          </Field>
          <Button type="submit" className="min-h-11">Test preferences</Button>
        </form>
      </Dialog>
    </>
  );
}
