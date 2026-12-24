/** Çizgiyle ayrılan bölüm: geniş ekranda başlık solda, içerik sağda. */
export function RuledSection({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid grid-cols-1 gap-x-16 gap-y-6 border-t border-line py-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <h2 className="text-2xl">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
