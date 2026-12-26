"use client";

import { Search } from "lucide-react";
import { openCommandMenu } from "@/lib/events";

/** Başlıktaki hızlı geçiş menüsünü açar (404 sayfası gibi yerlerden). */
export function SearchButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openCommandMenu}
      className="dugme"
    >
      <Search className="size-4" aria-hidden="true" /> {label}
    </button>
  );
}
