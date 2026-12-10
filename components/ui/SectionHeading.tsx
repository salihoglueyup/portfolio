export function SectionHeading({ label, title, lead }: { label: string; title: string; lead?: string }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{label}</p>
      <h2 className="mt-3 max-w-2xl text-3xl font-medium tracking-tight sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 max-w-xl text-lg text-muted">{lead}</p>}
    </div>
  );
}
