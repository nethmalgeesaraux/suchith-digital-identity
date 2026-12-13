import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../../components/site/site-header";
import { SiteFooter } from "../../../components/site/site-footer";
import { Reveal } from "../../../components/site/reveal";
import { getChapter, journeyChapters, journeyHref } from "../../../lib/site-data";

const gradients = [
  "from-[#111111] to-[#3a3a3a]",
  "from-[#4a4a4a] to-[#161616]",
  "from-[#2a2a2a] to-[#0a0a0a]",
];

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return journeyChapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return { title: "Not found" };
  return {
    title: chapter.label,
    description: chapter.description,
  };
}

export default async function JourneyChapterPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();

  const index = journeyChapters.indexOf(chapter);
  const total = journeyChapters.length;
  const number = String(index + 1).padStart(2, "0");
  const prev = journeyChapters[(index - 1 + total) % total];
  const next = journeyChapters[(index + 1) % total];

  return (
    <main className="flex min-h-screen flex-col bg-transparent text-site-text">
      <SiteHeader />

      {/* Chapter hero */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden="true" className="blob -left-24 -top-24 -z-10 h-[24rem] w-[24rem] bg-site-accent/15" />

        <div className="mx-auto max-w-7xl px-6 pb-20 pt-12 md:pt-20">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-site-muted">
              <Link href="/" className="transition hover:text-site-text">Home</Link>
              <span>/</span>
              <Link href="/#journey" className="transition hover:text-site-text">My Journey</Link>
              <span>/</span>
              <span className="text-site-accent">{chapter.label}</span>
            </nav>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-10 text-7xl font-bold text-site-text/10 md:text-9xl">{number}</p>
          </Reveal>

          <Reveal delay={200}>
            <span className="inline-flex rounded-full border border-site-border px-3 py-1 text-xs uppercase tracking-wider text-site-accent-soft">
              {chapter.group}
            </span>
            <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-7xl">
              <span className="text-gradient-animate font-serif font-normal italic">
                {chapter.label}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-site-muted">
              {chapter.description}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story + image */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-16 md:grid-cols-[1.2fr_1fr] md:items-center">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">The story</h2>
          <div className="mt-6 space-y-5 leading-8 text-site-muted">
            <p>{chapter.description}</p>
            <p>
              Replace this text with the full story of {chapter.label}: what happened,
              what it taught you, and why it still matters today.
            </p>
            <p>
              Add more paragraphs, photos or milestones here. Each chapter page uses the
              same layout, so every part of the journey looks consistent.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-site-border bg-site-surface shadow-2xl shadow-black/50">
            <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradients[index % gradients.length]} transition duration-700 group-hover:scale-105`}>
              <span className="font-serif text-8xl italic text-white/20">{number}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-16 text-white">
              <p className="font-serif italic text-xl">{chapter.label}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Moments */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-site-accent">Moments</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">From this chapter</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n, i) => (
            <Reveal key={n} delay={i * 120}>
              <div className={`group flex aspect-[4/3] items-end overflow-hidden rounded-2xl border border-site-border bg-gradient-to-br ${gradients[i]} p-5`}>
                <span className="text-sm font-semibold text-white/80">Moment {String(n).padStart(2, "0")}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Prev / next chapter */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-24">
        <div className="grid gap-5 md:grid-cols-2">
          <Link
            href={journeyHref(prev.slug)}
            className="group rounded-2xl border border-site-border bg-site-surface p-7 transition duration-500 hover:-translate-y-1 hover:border-site-primary/60"
          >
            <p className="text-xs uppercase tracking-wider text-site-subtle">← Previous chapter</p>
            <p className="mt-2 text-xl font-semibold transition group-hover:text-site-accent">{prev.label}</p>
          </Link>
          <Link
            href={journeyHref(next.slug)}
            className="group rounded-2xl border border-site-border bg-site-surface p-7 text-right transition duration-500 hover:-translate-y-1 hover:border-site-primary/60"
          >
            <p className="text-xs uppercase tracking-wider text-site-subtle">Next chapter →</p>
            <p className="mt-2 text-xl font-semibold transition group-hover:text-site-accent">{next.label}</p>
          </Link>
        </div>

        <div className="mt-10 text-center">
          <Link href="/#journey" className="text-sm font-semibold text-site-accent transition hover:text-site-text">
            ← Back to all chapters
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
