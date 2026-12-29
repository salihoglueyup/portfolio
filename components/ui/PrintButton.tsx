"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="dugme"
    >
      <Printer className="size-4" /> {label}
    </button>
  );
}
