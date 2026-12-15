"use client";

import { useEffect, useState } from "react";

/**
 * Hesap sonucunu ekran okuyucuya tek cümleyle söyler. Kaydırıcı sürüklenirken her ara değeri
 * okumasın diye değişiklik durduktan sonra yazılır; ilk açılışta sessizdir.
 */
export function SpokenResult({ text }: { text: string }) {
  const [initial] = useState(text);
  const [spoken, setSpoken] = useState("");

  useEffect(() => {
    if (!spoken && text === initial) return;
    const timer = setTimeout(() => setSpoken(text), 600);
    return () => clearTimeout(timer);
  }, [text, initial, spoken]);

  return (
    <p role="status" className="sr-only">
      {spoken}
    </p>
  );
}
