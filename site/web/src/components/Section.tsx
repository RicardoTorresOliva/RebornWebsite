export function Section({ eyebrow, title, lead, id, children }: {
  eyebrow?: string; title: string; lead?: string; id?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="max-w-2xl">
        {eyebrow && <p className="t-eyebrow">{eyebrow}</p>}
        <h2 className="t-title mt-3">{title}</h2>
        {lead && <p className="t-lead mt-4">{lead}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}
