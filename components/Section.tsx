export function Section({
  eyebrow,
  title,
  children
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-7 max-w-3xl">
        {eyebrow ? <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">{eyebrow}</p> : null}
        <h2 className="text-3xl font-semibold tracking-normal text-ink md:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
