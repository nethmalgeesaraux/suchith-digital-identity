"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "../components/site/site-header";
import { SiteFooter } from "../components/site/site-footer";
import { Reveal } from "../components/site/reveal";
import { CvBanner } from "../components/site/cv-banner";
import { ContactSection } from "../components/site/contact-section";
import {
  AboutSection,
  AchievementsSection,
  ArticlesSection,
  GallerySection,
} from "../components/site/landing-sections";
import { gallery, journeyChapters, journeyHref, keyAchievements } from "../lib/site-data";

/* ------------------------------------------------------------------ */
/*  DATA — hero cards. Put an image in `src` (e.g. "/hero/1.jpg" in   */
/*  the /public folder). Empty src shows a styled placeholder.         */
/* ------------------------------------------------------------------ */

const heroCards = [
  { title: "Student Life", src: "", tone: "from-[#111111] to-[#3a3a3a]" },
  { title: "As an Engineer", src: "", tone: "from-[#2b2b2b] to-[#0a0a0a]" },
  { title: "University Life", src: "", tone: "from-[#4a4a4a] to-[#161616]" },
  { title: "As an AI Artist", src: "", tone: "from-[#6b6b6b] to-[#1f1f1f]" },
  { title: "Family Life", src: "", tone: "from-[#333333] to-[#000000]" },
];

/* ------------------------------------------------------------------ */
/*  SMALL HELPERS                                                      */
/* ------------------------------------------------------------------ */

/** Counts from 0 up to `to` when it becomes visible. */
function CountUp({ to }: { to: number }) {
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

  return <span ref={ref}>{value}</span>;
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
  onSelect,
}: {
  title: string;
  src: string;
  tone: string;
  offset: number; // -2..2 (0 = centre)
  featured: boolean;
  onSelect: () => void;
}) {
  const distance = Math.abs(offset);
  const style = {
    transform: `translateY(${distance * 28}px) rotate(${offset * 7}deg)${featured ? " scale(1.06)" : ""}`,
    zIndex: 5 - distance,
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={featured}
      aria-label={`Show ${title}`}
      style={style}
      className={`group relative aspect-[3/4] w-[7.5rem] shrink-0 text-white overflow-hidden rounded-[1.75rem] border border-white/15 bg-site-surface shadow-2xl shadow-black/60 transition duration-700 sm:w-40 md:w-52 lg:w-60 ${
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
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c4b5fd]">
            Featured
          </p>
        )}
        <p className={`font-serif italic leading-tight ${featured ? "text-lg md:text-xl" : "text-sm"}`}>
          {title}
        </p>
      </div>
    </button>
  );
}

function Hero() {
  const total = heroCards.length;
  const centre = Math.floor(total / 2);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Advance every 10s. `active` is a dependency, so a manual pick restarts the 10s timer.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % total), 10000);
    return () => clearInterval(id);
  }, [paused, total, active]);

  // Position of card i relative to the active card, wrapped into -centre..centre
  const wrap = (i: number) => (((i - active + centre) % total) + total) % total - centre;

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="blob -left-24 -top-32 -z-10 h-[28rem] w-[28rem] bg-site-accent/15" />
      <div
        aria-hidden="true"
        className="blob -right-32 top-40 -z-10 h-[24rem] w-[24rem] bg-site-accent/12"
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
            <span className="text-gradient-animate font-serif font-normal italic">Gunarathna.</span>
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
              className="btn-shine rounded-full bg-site-primary px-7 text-white py-3.5 font-semibold shadow-lg shadow-site-primary/30 transition hover:-translate-y-0.5 hover:bg-site-primary-hover active:translate-y-0 active:scale-[0.98]"
            >
              Explore My Journey →
            </Link>
            <Link
              href="#about"
              className="rounded-full border border-site-text/20 px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-site-accent hover:text-site-accent"
            >
              About Me
            </Link>
          </div>
        </Reveal>

        {/* Fanned image collection */}
        <div
          className="mt-20 flex items-center justify-center md:mt-24"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {heroCards.map((card, i) => {
            const offset = wrap(i);
            const hideOnMobile = Math.abs(offset) === 2 ? "hidden sm:block" : "";
            return (
              <Reveal
                key={card.title}
                delay={150 + Math.abs(i - centre) * 120}
                className={`${i === 0 ? "" : "-ml-6 md:-ml-10"} ${hideOnMobile}`}
              >
                <HeroFanCard
                  title={card.title}
                  src={card.src}
                  tone={card.tone}
                  offset={offset}
                  featured={offset === 0}
                  onSelect={() => setActive(i)}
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
                <CountUp to={keyAchievements.length} />
              </p>
              <p className="mt-1 text-sm text-site-muted">Key Achievements</p>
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
/*  JOURNEY OVERVIEW — each card links to its chapter page              */
/* ------------------------------------------------------------------ */

function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-site-accent">My Journey</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Chapters of my life.</h2>
        <p className="mt-4 max-w-2xl leading-7 text-site-muted">
          Each chapter is a different side of the same story. Pick one from the My Journey menu or open a card below.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {journeyChapters.map((item, i) => (
          <Reveal key={item.slug} delay={(i % 3) * 100} className="h-full">
            <Link
              href={journeyHref(item.slug)}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-site-border bg-site-surface p-7 transition duration-500 hover:-translate-y-1.5 hover:border-site-primary/60 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-site-primary to-site-accent transition-transform duration-500 group-hover:scale-x-100" />

              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold text-site-text/10 transition group-hover:text-site-primary/40">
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
/*  PAGE — single landing page with sections                           */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-transparent text-site-text">
      <SiteHeader />
      <Hero />
      <Marquee />
      
      <AboutSection />
      <Journey />
      <GallerySection />
      <AchievementsSection />
      <ArticlesSection />
      <CvBanner />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
