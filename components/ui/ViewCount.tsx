"use client";

import { useEffect, useState } from "react";

/** Yazının okunma sayısı; sayaç kapalıysa hiç görünmez. */
export function ViewCount({ slug, label }: { slug: string; label: string }) {
  const [count, setCount] = useState<number>();

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/goruntulenme", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number } | null) => data?.count && setCount(data.count))
      .catch(() => {});
    return () => controller.abort();
  }, [slug]);

  if (!count) return null;
  return (
    <>
      {" "}
      · {count.toLocaleString()} {label}
    </>
  );
}
