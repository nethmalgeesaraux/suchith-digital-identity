"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "../components/site/site-header";
import { SiteFooter } from "../components/site/site-footer";
import { Reveal } from "../components/site/reveal";
import { journeyChapters, journeyHref } from "../lib/site-data";

/* ------------------------------------------------------------------ */
/*  DATA — home page content. Edit text, images and links here         */
/* ------------------------------------------------------------------ */

// Hero fan cards. Put an image in `src` (e.g. "/hero/1.jpg" in the /public folder,
// or a full image URL). Empty src shows a styled placeholder.
const heroCards = [
  { title: "Student Life", src: "", tone: "from-[#4338CA] to-[#11172B]" },
  { title: "As an Engineer", src: "", tone: "from-[#0F766E] to-[#11172B]" },
  { title: "University Life", src: "", tone: "from-[#6C3BFF] to-[#171D36]" },
  { title: "As an AI Artist", src: "", tone: "from-[#A78BFA]/80 to-[#171D36]" },
  { title: "Family Life", src: "", tone: "from-[#9D174D] to-[#11172B]" },
];

// Gallery: put a Google/Unsplash image URL in `src`, or a file path like "/gallery/1.jpg"
// (copy the image into the /public/gallery folder). Empty src shows a styled placeholder.
const gallery = [
  { title: "Campus Days", caption: "Learning and friendships", src: "", span: "md:col-span-2 md:row-span-2" },
  { title: "Research Lab", caption: "Questions worth asking", src: "", span: "" },
  { title: "Community", caption: "Shared moments", src: "", span: "" },
  { title: "Creative Work", caption: "Art meets code", src: "", span: "" },
  { title: "Travel & Reflection", caption: "New places, new views", src: "", span: "md:col-span-2" },
  { title: "Family Moments", caption: "Home and heart", src: "", span: "" },
];

const achievements = [
  { year: "2025", title: "Achievement title", text: "Short description of this milestone goes here." },
  { year: "2024", title: "Achievement title", text: "Short description of this milestone goes here." },
  { year: "2023", title: "Achievement title", text: "Short description of this milestone goes here." },
  { year: "2022", title: "Achievement title", text: "Short description of this milestone goes here." },
];

const articles = [
  { tag: "Education", title: "Article title goes here", excerpt: "A short summary that makes the reader want to continue.", time: "5 min read" },
  { tag: "Innovation", title: "Article title goes here", excerpt: "A short summary that makes the reader want to continue.", time: "7 min read" },
  { tag: "Life", title: "Article title goes here", excerpt: "A short summary that makes the reader want to continue.", time: "4 min read" },
];

const gradients = [
  "from-[#6C3BFF] to-[#11172B]",
  "from-[#A78BFA]/70 to-[#171D36]",
  "from-[#25204B] to-[#080B1A]",
  "from-[#4338CA] to-[#11172B]",
];

/* ------------------------------------------------------------------ */
/*  SMALL HELPERS                                                      */
/* ------------------------------------------------------------------ */

/** Counts from 0 up to `to` when it becomes visible. */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        const start = performance.now();
        const duration = 1200;
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function SectionHeading({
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
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-site-accent">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-site-muted">{description}</p>
      )}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */

/** One tall card in the fanned hero collection. Cards near the centre sit higher and larger. */
function HeroFanCard({
  title,
  src,
  tone,
  offset,
  featured,
}: {
  title: string;
  src: string;
  tone: string;
  offset: number; // -2..2 (0 = centre)
  featured: boolean;
}) {
  const distance = Math.abs(offset);
  const style = {
    transform: `translateY(${distance * 28}px) rotate(${offset * 7}deg)${featured ? " scale(1.06)" : ""}`,
    zIndex: 5 - distance,
  };

  return (
    <div
      style={style}
      className={`group relative aspect-[3/4] w-[7.5rem] shrink-0 overflow-hidden rounded-[1.75rem] border border-white/15 bg-site-surface shadow-2xl shadow-black/60 transition duration-700 sm:w-40 md:w-52 lg:w-60 ${
        featured ? "ring-1 ring-site-accent/40" : ""
      }`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${tone} transition duration-700 group-hover:scale-110`}
        >
          <span className="text-5xl font-bold text-white/15">{featured ? "★" : "✦"}</span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 pt-12">
        {featured && (
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-site-accent-soft">
            Featured
          </p>
        )}
        <p className={`font-serif italic leading-tight ${featured ? "text-lg md:text-xl" : "text-sm"}`}>
          {title}
        </p>
      </div>
    </div>
  );
}

function Hero() {
  // Centre card is the middle of the array; neighbours fan out on both sides
  const centre = Math.floor(heroCards.length / 2);

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="blob -left-24 -top-32 -z-10 h-[28rem] w-[28rem] bg-site-primary/30"
      />
      <div
        aria-hidden="true"
        className="blob -right-32 top-40 -z-10 h-[24rem] w-[24rem] bg-site-accent/20"
        style={{ animationDelay: "-6s" }}
      />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 text-center md:pt-28">
        <Reveal>
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-site-primary/40 bg-site-primary/10 px-4 py-2 text-sm text-site-accent-soft">
            <span className="pulse-dot h-2 w-2 rounded-full bg-site-accent" />
            Welcome to my personal space
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h1 className="text-5xl leading-[1.05] tracking-tight md:text-8xl">
            <span className="font-bold">Suchith</span>{" "}
            <span className="text-gradient-animate font-serif font-normal italic">
              Gunarathna.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={300}>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-8 text-site-muted">
            Exploring knowledge, embracing opportunities, and building a meaningful
            journey through education, innovation, research, and life experiences.
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="#journey"
              className="btn-shine rounded-full bg-site-primary px-7 py-3.5 font-semibold shadow-lg shadow-site-primary/30 transition hover:-translate-y-0.5 hover:bg-site-primary-hover"
            >
              Explore My Journey →
            </Link>
            <Link
              href="#about"
              className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-site-accent hover:text-site-accent"
            >
              About Me
            </Link>
          </div>
        </Reveal>

        {/* Fanned image collection */}
        <div className="mt-20 flex items-center justify-center md:mt-24">
          {heroCards.map((card, i) => {
            const offset = i - centre;
            // Hide the outermost cards on very small screens so the fan fits
            const hideOnMobile = Math.abs(offset) === 2 ? "hidden sm:block" : "";
            return (
              <Reveal
                key={card.title}
                delay={150 + Math.abs(offset) * 120}
                className={`${i === 0 ? "" : "-ml-6 md:-ml-10"} ${hideOnMobile}`}
              >
                <HeroFanCard
                  title={card.title}
                  src={card.src}
                  tone={card.tone}
                  offset={offset}
                  featured={offset === 0}
                />
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={500}>
          <div className="mt-24 flex flex-wrap justify-center gap-10 border-t border-site-border pt-8 md:gap-16">
            <div>
              <p className="text-3xl font-bold">
                <CountUp to={journeyChapters.length} />
              </p>
              <p className="mt-1 text-sm text-site-muted">Journey Chapters</p>
            </div>
            <div>
              <p className="text-3xl font-bold">
                <CountUp to={gallery.length} />
              </p>
              <p className="mt-1 text-sm text-site-muted">Gallery Moments</p>
            </div>
            <div>
              <p className="text-3xl font-bold">
                <CountUp to={achievements.length} />
              </p>
              <p className="mt-1 text-sm text-site-muted">Achievements</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  MARQUEE                                                            */
/* ------------------------------------------------------------------ */

function Marquee() {
  // Duplicated so the loop is seamless (track moves -50%)
  const items = [...journeyChapters, ...journeyChapters];
  return (
    <div className="relative overflow-hidden border-y border-site-border bg-site-surface/60 py-5">
      <div className="marquee-track flex w-max whitespace-nowrap text-sm uppercase tracking-[0.3em] text-site-muted">
        {items.map((item, i) => (
          <span key={`${item.slug}-${i}`} className="flex items-center gap-12 pr-12">
            {item.label.replace(/^As an? /, "")}
            <span className="text-site-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                              */
/* ------------------------------------------------------------------ */

function About() {
  const highlights = [
    { title: "Learning", text: "Always curious, always studying something new." },
    { title: "Building", text: "From ideas to working products and real impact." },
    { title: "Sharing", text: "Teaching, writing and creating so others can grow too." },
  ];

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-start gap-14 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="About" title="A journey built on curiosity." />
          <Reveal delay={150}>
            <p className="mt-8 leading-8 text-site-muted">
              This space brings together the chapters of my life: the classrooms that
              started it all, the projects that taught me to build, the research that
              sharpened my thinking, and the people who keep me grounded. Every section
              here is a piece of that story.
            </p>
            <p className="mt-5 leading-8 text-site-muted">
              Explore the journey from the menu above, browse the gallery, or get in touch
              to talk about ideas, collaborations, or anything in between.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 120}>
              <div className="group flex gap-5 rounded-2xl border border-site-border bg-site-surface p-6 transition duration-500 hover:-translate-y-1 hover:border-site-primary/50">
                <span className="text-3xl font-bold text-site-primary/60 transition group-hover:text-site-accent">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{h.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-site-muted">{h.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  JOURNEY — overview cards, each links to its own chapter page        */
/* ------------------------------------------------------------------ */

function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="My Journey"
        title="Chapters of my life."
        description="Each chapter is a different side of the same story. Pick one from the My Journey menu or open a card below."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {journeyChapters.map((item, i) => (
          <Reveal key={item.slug} delay={(i % 3) * 100} className="h-full">
            <Link
              href={journeyHref(item.slug)}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-site-border bg-site-surface p-7 transition duration-500 hover:-translate-y-1.5 hover:border-site-primary/60 hover:shadow-[0_24px_60px_-20px_rgba(108,59,255,0.5)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-site-primary to-site-accent transition-transform duration-500 group-hover:scale-x-100" />

              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold text-white/10 transition group-hover:text-site-primary/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-site-border px-3 py-1 text-[11px] uppercase tracking-wider text-site-accent-soft">
                  {item.group}
                </span>
              </div>

              <h3 className="mt-8 text-xl font-semibold">{item.label}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-site-muted">{item.description}</p>

              <p className="mt-6 text-sm font-semibold text-site-accent opacity-0 transition duration-500 group-hover:opacity-100">
                Read the chapter →
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  GALLERY                                                            */
/* ------------------------------------------------------------------ */

function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Gallery"
        title="Moments worth keeping."
        description="A few frames from the places, people and projects that shaped the journey."
      />

      <div className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {gallery.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 100} className={`h-full ${item.span}`}>
            <figure className="group relative h-full overflow-hidden rounded-2xl border border-site-border bg-site-surface">
              {item.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradients[i % gradients.length]} transition duration-700 group-hover:scale-110`}
                >
                  <span className="text-6xl font-bold text-white/15">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              )}

              <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 transition duration-500 group-hover:translate-y-0">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-white/70">{item.caption}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ACHIEVEMENTS                                                       */
/* ------------------------------------------------------------------ */

function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Achievements" title="Milestones along the way." />

      <div className="relative mt-14 max-w-3xl">
        <div className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-site-primary via-site-accent to-transparent" />

        <div className="grid gap-10">
          {achievements.map((a, i) => (
            <Reveal key={`${a.year}-${i}`} delay={i * 120}>
              <div className="relative pl-12">
                <span className="pulse-dot absolute left-0 top-2 h-6 w-6 rounded-full border-4 border-site-bg bg-site-accent" />
                <p className="text-sm font-semibold text-site-accent">{a.year}</p>
                <h3 className="mt-1 text-xl font-semibold">{a.title}</h3>
                <p className="mt-2 leading-7 text-site-muted">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ARTICLES                                                           */
/* ------------------------------------------------------------------ */

function Articles() {
  return (
    <section id="articles" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Articles"
        title="Thoughts on paper."
        description="Essays and notes on education, innovation and everyday life."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {articles.map((a, i) => (
          <Reveal key={`${a.title}-${i}`} delay={i * 120} className="h-full">
            <Link
              href="#articles"
              className="group flex h-full flex-col rounded-2xl border border-site-border bg-site-surface p-7 transition duration-500 hover:-translate-y-1.5 hover:border-site-primary/60"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-site-primary/10 px-3 py-1 font-semibold text-site-accent-soft">
                  {a.tag}
                </span>
                <span className="text-site-muted">{a.time}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold transition group-hover:text-site-accent">
                {a.title}
              </h3>
              <p className="mt-3 flex-1 leading-7 text-site-muted">{a.excerpt}</p>
              <p className="mt-6 text-sm font-semibold text-site-accent">Read article →</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT                                                            */
/* ------------------------------------------------------------------ */

function Contact() {
  const links = [
    { label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
    { label: "LinkedIn", value: "linkedin.com/in/yourname", href: "#" },
    { label: "GitHub", value: "github.com/yourname", href: "#" },
  ];

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-site-border bg-gradient-to-br from-site-surface via-site-surface-2 to-site-bg p-10 md:p-16">
          <div aria-hidden="true" className="blob -right-20 -top-20 h-72 w-72 bg-site-primary/30" />

          <div className="relative grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-site-accent">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
                Let&apos;s build something together.
              </h2>
              <p className="mt-4 max-w-md leading-7 text-site-muted">
                Collaborations, speaking, research or just a conversation — my inbox is open.
              </p>
            </div>

            <div className="grid gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="group flex items-center justify-between rounded-2xl border border-site-border bg-site-bg/60 px-6 py-5 transition duration-300 hover:border-site-accent hover:bg-site-primary/10"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-site-muted">{l.label}</p>
                    <p className="mt-1 font-medium">{l.value}</p>
                  </div>
                  <span className="text-xl text-site-accent transition group-hover:translate-x-1">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-site-bg text-white">
      <SiteHeader />
      <Hero />
      <Marquee />
      <About />
      <Journey />
      <Gallery />
      <Achievements />
      <Articles />
      <Contact />
      <SiteFooter />
    </main>
  );
}
