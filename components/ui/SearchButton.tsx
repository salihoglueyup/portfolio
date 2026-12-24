"use client";

import { Search } from "lucide-react";
import { openCommandMenu } from "@/lib/events";

/** Başlıktaki hızlı geçiş menüsünü açar (404 sayfası gibi yerlerden). */
export function SearchButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openCommandMenu}
      className="inline-flex items-center gap-2 rounded-full border border-field px-6 py-3 font-semibold hover:border-accent hover:text-accent"
    >
      <Search className="size-4" aria-hidden="true" /> {label}
    </button>
  );
}
