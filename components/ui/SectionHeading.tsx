export function SectionHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10">
      <h2 className="max-w-3xl text-3xl sm:text-5xl">{title}</h2>
      {lead && <p className="mt-4 max-w-xl text-lg text-muted">{lead}</p>}
    </div>
  );
}
