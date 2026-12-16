"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  Flower2,
  GraduationCap,
  Heart,
  Landmark,
  Lightbulb,
  Microscope,
  Presentation,
  Radio,
  Rocket,
  Sparkles,
  Telescope,
  Users,
} from "lucide-react";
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

const journeyIcons = [
  GraduationCap,
  Landmark,
  Code2,
  Presentation,
  Rocket,
  Microscope,
  Lightbulb,
  Radio,
  Telescope,
  BookOpen,
  Sparkles,
  Heart,
  Users,
  Flower2,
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
    transform: `translate(-50%, -50%) translateX(${offset * 205}px) translateY(${distance * 24}px) rotateY(${offset * -16}deg) rotateZ(${offset * 3.5}deg) scale(${featured ? 1.3 : distance === 1 ? 0.9 : 0.72})`,
    zIndex: 10 - distance,
    opacity: 1 - distance * 0.12,
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={featured}
      aria-label={`Show ${title}`}
      style={style}
      className={`hero-fan-card group relative aspect-[1.45] w-[17rem] shrink-0 overflow-hidden rounded-[1.25rem] border border-white/15 bg-[#101014] text-left text-white shadow-[0_28px_80px_-28px_rgba(0,0,0,0.9)] transition duration-700 sm:w-[24rem] lg:w-[30rem] ${
        featured ? "ring-1 ring-site-accent/50" : ""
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
          className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br ${tone} transition duration-700 group-hover:scale-[1.03]`}
        >
          <div aria-hidden="true" className="absolute inset-0 p-4 text-left sm:p-6">
            <div className="flex items-center justify-between border-b border-white/15 pb-2 text-[7px] uppercase tracking-[0.2em] text-white/55">
              <span>Suchith Gunarathna</span><span>Portfolio preview</span>
            </div>
            <div className="mt-4 grid grid-cols-[1fr_0.7fr] gap-3">
              <div className="space-y-2 pt-2">
                <div className="h-1.5 w-2/3 rounded bg-white/75" />
                <div className="h-1 w-full rounded bg-white/20" />
                <div className="h-1 w-4/5 rounded bg-white/15" />
                <div className="mt-3 h-5 w-16 rounded-full border border-site-accent/50 bg-site-primary/20" />
              </div>
              <div className="aspect-[0.85] rounded-lg border border-white/15 bg-white/[0.06] p-2">
                <div className="h-full rounded bg-gradient-to-br from-site-primary/30 to-white/[0.04]" />
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="h-7 rounded border border-white/10 bg-white/[0.04]" />
              <div className="h-7 rounded border border-white/10 bg-white/[0.04]" />
              <div className="h-7 rounded border border-white/10 bg-white/[0.04]" />
            </div>
          </div>
          <span className="text-5xl font-bold text-white/15">{featured ? "★" : "✦"}</span>
        </div>
      )}

      {!src && (
        <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[8px] uppercase tracking-[0.16em] text-white/65">
          Replace with project image
        </span>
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
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  // Advance every 10s. `active` is a dependency, so a manual pick restarts the 10s timer.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
          className="hero-fan-controls-wrap mt-16 md:mt-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
        >
          <div
            className="hero-fan-viewport"
            onPointerMove={(event) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            setPointer({
              x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
              y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
            });
            }}
            onPointerLeave={() => setPointer({ x: 0, y: 0 })}
          >
            <div
              className="hero-fan-track"
              style={{ transform: `rotateX(${pointer.y * -1.2}deg) rotateY(${pointer.x * 1.6}deg)` }}
            >
              {heroCards.map((card, i) => {
                const offset = wrap(i);
                return (
                  <HeroFanCard
                    key={card.title}
                    title={card.title}
                    src={card.src}
                    tone={card.tone}
                    offset={offset}
                    featured={offset === 0}
                    onSelect={() => setActive(i)}
                  />
                );
              })}
            </div>
            <button
              type="button"
              aria-label="Show previous featured card"
              onClick={() => setActive((current) => (current - 1 + total) % total)}
              className="hero-fan-arrow hero-fan-arrow-left"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Show next featured card"
              onClick={() => setActive((current) => (current + 1) % total)}
              className="hero-fan-arrow hero-fan-arrow-right"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-3 flex justify-center gap-2" role="group" aria-label="Choose featured card">
            {heroCards.map((card, i) => (
              <button
                key={card.title}
                type="button"
                aria-label={`Show ${card.title}`}
                aria-current={wrap(i) === 0 ? "true" : undefined}
                onClick={() => setActive(i)}
                className={`hero-fan-dot ${wrap(i) === 0 ? "hero-fan-dot-active" : ""}`}
              />
            ))}
          </div>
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
              className="premium-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-site-border bg-site-surface p-7"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-site-primary to-site-accent transition-transform duration-500 group-hover:scale-x-100" />

              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold text-site-text/10 transition group-hover:text-site-primary/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex items-center gap-2 rounded-full border border-site-border px-3 py-1 text-[11px] uppercase tracking-wider text-site-accent-soft">
                  {(() => {
                    const Icon = journeyIcons[i % journeyIcons.length];
                    return <Icon className="h-3.5 w-3.5" aria-hidden="true" />;
                  })()}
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
