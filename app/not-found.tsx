import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60svh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight">Aradığınız sayfa bulunamadı.</h1>
      <Link href="/" className="mt-6 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent">
        Ana sayfaya dön
      </Link>
    </main>
  );
}
