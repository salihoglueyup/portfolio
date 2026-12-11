"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60svh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <h1 className="text-3xl font-medium tracking-tight">Bir şeyler ters gitti.</h1>
      <p className="mt-3 text-muted">Sayfa yüklenemedi. Tekrar deneyebilirsiniz.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
      >
        Tekrar dene
      </button>
    </main>
  );
}
