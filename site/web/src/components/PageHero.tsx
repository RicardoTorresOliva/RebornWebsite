export function PageHero({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8 pt-20 md:pt-28">
      {eyebrow && <p className="t-eyebrow enter enter-deco">{eyebrow}</p>}
      <h1 className="t-display enter enter-lead mt-4 max-w-4xl">{title}</h1>
      {lead && <p className="t-lead enter enter-support mt-6 max-w-2xl">{lead}</p>}
    </section>
  );
}
