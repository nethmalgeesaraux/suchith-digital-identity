import { Award, Briefcase, Cloud, Code2, Download, GraduationCap, HeartPulse, Brain, Medal, MessageCircle, Music, Sparkles, Sprout, Target, Trophy, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "./reveal";
import { SectionTitle } from "./section-title";
import {
  articles,
  awards,
  contactLinks,
  cvHref,
  education,
  experience,
  gallery,
  keyAchievements,
  profile,
  technicalExpertise,
  vision,
} from "../../lib/site-data";

/* ------------------------------------------------------------------ */
/*  ABOUT                                                              */
/* ------------------------------------------------------------------ */

const expertiseIcons = [Brain, HeartPulse, Code2, Cloud];

export function AboutSection() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <section id="about" className="mx-auto w-full max-w-7xl scroll-mt-28 px-6 py-24">
      <div className="grid items-start gap-14 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-6 rounded-full bg-site-accent/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-site-border bg-site-surface p-4 shadow-2xl shadow-site-primary/10">
              <div className="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-site-border bg-gradient-to-br from-[#2a2a2a] via-[#1a1a1a] to-[#0a0a0a]">
                {profile.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="bg-gradient-to-br from-white to-site-accent bg-clip-text text-8xl font-bold tracking-tighter text-transparent">
                    {initials}
                  </span>
                )}
              </div>
              <p className="mt-5 px-2 text-xl font-bold">{profile.name}</p>
              <p className="px-2 pb-2 text-sm text-site-muted">Solution Architect · AI Innovator · Entrepreneur</p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionTitle eyebrow="About" title={profile.title} />
          <div className="mt-8 space-y-5">
            {profile.bio.map((p, i) => (
              <Reveal key={i} delay={i * 120}>
                <p className="text-lg leading-8 text-site-muted">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {technicalExpertise.map((group, i) => {
              const Icon = expertiseIcons[i % expertiseIcons.length];
              return (
                <Reveal key={group.title} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-site-border bg-site-surface p-5">
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-site-accent" aria-hidden="true" />
                      <h3 className="text-sm font-semibold">{group.title}</h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="rounded-full border border-site-primary/30 bg-site-primary/10 px-2.5 py-1 text-xs text-site-accent-soft">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Experience + education */}
      <div className="mt-24 grid gap-14 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Experience" title="Professional journey." />
          <div className="relative mt-10 space-y-8 pl-8">
            <div className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-site-primary via-site-accent to-transparent" />
            {experience.map((e, i) => (
              <Reveal key={e.org} delay={i * 120}>
                <div className="relative">
                  <Briefcase className="absolute -left-8 top-1 h-4 w-4 text-site-accent" aria-hidden="true" />
                  <p className="text-sm font-semibold text-site-accent">{e.org}</p>
                  <h3 className="mt-1 text-lg font-semibold">{e.role}</h3>
                  <p className="mt-2 leading-7 text-site-muted">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle eyebrow="Education" title="Academic background." />
          <div className="mt-10 grid gap-5">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 120}>
                <div className="flex gap-5 rounded-2xl border border-site-border bg-site-surface p-6">
                  <GraduationCap className="mt-1 h-6 w-6 shrink-0 text-site-accent" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">{e.degree}</h3>
                    <p className="text-sm text-site-accent-soft">{e.org}</p>
                    <p className="mt-2 leading-7 text-site-muted">{e.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Vision & leadership */}
      <Reveal>
        <div className="relative mt-24 overflow-hidden rounded-3xl border border-site-border bg-gradient-to-br from-site-surface via-site-surface-2 to-site-bg p-10 md:p-14">
          <div aria-hidden="true" className="blob -right-20 -top-20 h-72 w-72 bg-site-accent/15" />
          <div className="relative max-w-3xl">
            <Target className="h-8 w-8 text-site-accent" aria-hidden="true" />
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-site-accent">Vision &amp; leadership</p>
            <p className="mt-4 text-xl leading-9">{vision}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  GALLERY                                                            */
/* ------------------------------------------------------------------ */

const gradients = [
  "from-[#111111] to-[#3a3a3a]",
  "from-[#4a4a4a] to-[#161616]",
  "from-[#2a2a2a] to-[#0a0a0a]",
  "from-[#6b6b6b] to-[#1f1f1f]",
];

export function GallerySection() {
  return (
    <section id="gallery" className="mx-auto w-full max-w-7xl scroll-mt-28 px-6 py-24">
      <SectionTitle
        eyebrow="Gallery"
        title="Moments worth keeping."
        description="A few frames from the places, people and projects that shaped the journey."
      />

      <div className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((item, i) => {
          const span = i === 0 ? "lg:row-span-2" : i === 5 ? "lg:col-span-2" : "";
          return (
            <Reveal key={`${item.title}-${i}`} delay={(i % 3) * 100} className={`h-full ${span}`}>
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
                    <span className="text-6xl font-bold text-white/15">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                )}

                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 text-white transition duration-500 group-hover:translate-y-0">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-white/70">{item.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ACHIEVEMENTS                                                       */
/* ------------------------------------------------------------------ */

const achievementIcons = [HeartPulse, MessageCircle, Sparkles, Sprout, Music];
const awardIcons = [Trophy, Medal, Award];

export function AchievementsSection() {
  return (
    <section id="achievements" className="mx-auto w-full max-w-7xl scroll-mt-28 px-6 py-24">
      <SectionTitle eyebrow="Achievements" title="Milestones along the way." />

      {/* Projects */}
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {keyAchievements.map((text, i) => {
          const Icon = achievementIcons[i % achievementIcons.length];
          return (
            <Reveal key={i} delay={i * 80} className="h-full">
              <div className="group flex h-full gap-5 rounded-2xl border border-site-border bg-site-surface p-6 transition duration-500 hover:-translate-y-1 hover:border-site-primary/60">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-site-primary/15 text-site-accent transition group-hover:bg-site-primary group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="leading-7 text-site-muted">{text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Awards */}
      <div className="mt-20">
        <SectionTitle eyebrow="Awards & recognition" title="Honours and medals." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {awards.map((a, i) => {
            const Icon = awardIcons[i % awardIcons.length];
            return (
              <Reveal key={a} delay={i * 100} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-site-border bg-site-surface p-7 transition duration-500 hover:-translate-y-1.5 hover:border-site-primary/60">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-site-primary/15 text-site-accent transition group-hover:bg-site-primary group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-lg font-semibold leading-7">{a}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ARTICLES                                                           */
/* ------------------------------------------------------------------ */

export function ArticlesSection() {
  return (
    <section id="articles" className="mx-auto w-full max-w-7xl scroll-mt-28 px-6 py-24">
      <SectionTitle
        eyebrow="Articles"
        title="Thoughts on paper."
        description="Essays and notes on education, innovation and everyday life."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {articles.map((a, i) => (
          <Reveal key={`${a.title}-${i}`} delay={i * 120} className="h-full">
            <Link
              href={a.href}
              className="group flex h-full flex-col rounded-2xl border border-site-border bg-site-surface p-7 transition duration-500 hover:-translate-y-1.5 hover:border-site-primary/60"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-site-primary/10 px-3 py-1 font-semibold text-site-accent-soft">{a.tag}</span>
                <span className="text-site-muted">{a.time}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold transition group-hover:text-site-accent">{a.title}</h3>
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

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto w-full max-w-7xl scroll-mt-28 px-6 py-24">
      <SectionTitle
        eyebrow="Contact"
        title="Let's build something together."
        description="Collaborations, speaking, research or just a conversation. My inbox is open."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {contactLinks.map((l, i) => (
          <Reveal key={l.label} delay={i * 100} className="h-full">
            <a
              href={l.href}
              className="group flex h-full flex-col justify-between rounded-2xl border border-site-border bg-site-surface p-7 transition duration-500 hover:-translate-y-1.5 hover:border-site-accent hover:bg-site-primary/10"
            >
              <p className="text-xs uppercase tracking-wider text-site-subtle">{l.label}</p>
              <p className="mt-6 break-all text-lg font-medium">{l.value}</p>
              <ArrowRight className="mt-8 h-5 w-5 text-site-accent transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </Reveal>
        ))}
      </div>

      {/* <Reveal delay={200}>
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-site-border bg-gradient-to-br from-site-surface to-site-bg p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="text-lg font-semibold">Want the full picture?</p>
            <p className="mt-2 text-site-muted">Download my CV for experience, education and projects in one page.</p>
          </div>
          <a
            href={cvHref}
            download
            className="btn-shine flex shrink-0 items-center gap-2 rounded-full bg-site-primary px-6 py-3.5 font-semibold transition hover:bg-site-primary-hover"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
        </div>
      </Reveal> */}
    </section>
  );
}
