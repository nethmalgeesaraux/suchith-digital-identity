import { Reveal } from "./reveal";

/** Eyebrow + title + optional text used inside sub-pages. */
export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal>
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-site-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl leading-7 text-site-muted">{description}</p>}
    </Reveal>
  );
}
