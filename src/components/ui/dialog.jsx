"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

export function Dialog({ title, open, onClose, children }) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const element = ref.current;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby={titleId} onCancel={onClose}
      className="w-[min(27rem,92vw)] rounded-3xl bg-white p-6 text-foreground shadow-xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 id={titleId} className="text-xl font-bold">{title}</h2>
        <button type="button" aria-label="Close dialog" onClick={onClose} className="rounded-full bg-background p-2">
          <X size={19} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
