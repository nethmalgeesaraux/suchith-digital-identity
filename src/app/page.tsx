
"use client";

import { useState } from "react";
import Link from "next/link";


const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Achievements", href: "#achievements" },
  { label: "Articles", href: "#articles" },
  { label: "Contact", href: "#contact" },
];

const journeyGroups = [
  {
    title: "Education & Career",
    items: [
      { label: "Student Life", href: "#student-life" },
      { label: "University Life", href: "#university-life" },
      { label: "As an Engineer", href: "#engineer" },
      { label: "As an Educator", href: "#educator" },
      { label: "As an Entrepreneur", href: "#entrepreneur" },
      { label: "As a Researcher", href: "#researcher" },
      { label: "As an Innovator", href: "#innovator" },
    ],
  },
  {
    title: "Creative & Public Life",
    items: [
      { label: "As an Influencer", href: "#influencer" },
      { label: "As an Astrologist", href: "#astrologist" },
      { label: "As an Author", href: "#author" },
      { label: "As an AI Artist", href: "#ai-artist" },
    ],
  },
  {
    title: "Personal Life",
    items: [
      { label: "Family Life", href: "#family-life" },
      { label: "Social Life", href: "#social-life" },
      { label: "Spiritual Life", href: "#spiritual-life" },
    ],
  },
];


export default function Home() {
  const [journeyOpen, setJourneyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#080B1A] text-white">
      {/* Header */}
      
{/* Header */}
<header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B1A]/95 backdrop-blur-xl">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

    <Link href="/" className="text-xl font-bold tracking-wide">
      SUCHITH<span className="text-[#A78BFA]">.</span>
    </Link>

    {/* Desktop Navigation */}
    <nav className="hidden items-center gap-7 md:flex">
      {navigation.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="text-sm text-[#A7AEC2] transition hover:text-white"
        >
          {item.label}
        </Link>
      ))}

      {/* My Journey Dropdown */}
      <div className="relative">
        <button
          onClick={() => setJourneyOpen(!journeyOpen)}
          className="flex items-center gap-2 text-sm text-[#A7AEC2] transition hover:text-white"
        >
          My Journey
          <span className="text-xs">{journeyOpen ? "▲" : "▼"}</span>
        </button>

        {journeyOpen && (
          <div className="absolute right-0 top-10 z-50 grid w-[520px] grid-cols-2 gap-6 rounded-2xl border border-white/10 bg-[#11172B] p-6 shadow-2xl">
            {journeyGroups.map((group) => (
              <div
                key={group.title}
                className={group.title === "Personal Life" ? "col-span-2 border-t border-white/10 pt-4" : ""}
              >
                <h3 className="mb-3 text-sm font-semibold text-[#A78BFA]">
                  {group.title}
                </h3>

                <div className="grid gap-2">
                  {group.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setJourneyOpen(false)}
                      className="rounded-lg px-2 py-1.5 text-sm text-[#A7AEC2] transition hover:bg-[#6C3BFF]/10 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>

    {/* Desktop Contact */}
    <Link
      href="#contact"
      className="hidden rounded-full bg-[#6C3BFF] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#805BFF] md:block"
    >
      Let's Connect
    </Link>

    {/* Mobile Menu Button */}
    <button
      onClick={() => setMobileOpen(!mobileOpen)}
      className="rounded-lg border border-white/10 px-4 py-2 text-sm md:hidden"
      aria-label="Toggle navigation menu"
      aria-expanded={mobileOpen}
    >
      {mobileOpen ? "Close ✕" : "Menu ☰"}
    </button>
  </div>

  {/* Mobile Navigation */}
  {mobileOpen && (
    <div className="border-t border-white/10 bg-[#11172B] px-6 py-5 md:hidden">
      <div className="grid gap-4">
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className="text-sm text-[#A7AEC2] hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="mb-4 text-sm font-semibold text-[#A78BFA]">
          My Journey
        </p>

        {journeyGroups.map((group) => (
          <div key={group.title} className="mb-5">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
              {group.title}
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {group.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-[#A7AEC2] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Link
        href="#contact"
        onClick={() => setMobileOpen(false)}
        className="mt-2 block rounded-full bg-[#6C3BFF] px-5 py-3 text-center text-sm font-semibold"
      >
        Let's Connect
      </Link>
    </div>
  )}
</header>


      {/* Hero Section */}
      <section className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2">
        {/* Introduction */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#6C3BFF]/40 bg-[#6C3BFF]/10 px-4 py-2 text-sm text-[#C4B5FD]">
            <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
            Welcome to my personal space
          </div>

          <p className="mb-4 text-lg text-[#A7AEC2]">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Suchith
            <br />
            <span className="bg-gradient-to-r from-[#A78BFA] to-[#6C3BFF] bg-clip-text text-transparent">
              Gunarathna.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#A7AEC2]">
            Exploring knowledge, embracing opportunities, and
            building a meaningful journey through education,
            innovation, research, and life experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#journey"
              className="rounded-full bg-[#6C3BFF] px-7 py-3.5 font-semibold transition hover:bg-[#805BFF]"
            >
              Explore My Journey →
            </Link>

            <Link
              href="#about"
              className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:border-[#A78BFA] hover:text-[#A78BFA]"
            >
              About Me
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap gap-10 border-t border-white/10 pt-8">
            <div>
              <p className="text-2xl font-bold text-white">01</p>
              <p className="mt-1 text-sm text-[#A7AEC2]">
                My Journey
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">02</p>
              <p className="mt-1 text-sm text-[#A7AEC2]">
                My Experiences
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">03</p>
              <p className="mt-1 text-sm text-[#A7AEC2]">
                My Achievements
              </p>
            </div>
          </div>
        </div>

        {/* Profile Visual Placeholder */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-full bg-[#6C3BFF]/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#11172B] p-5 shadow-2xl shadow-[#6C3BFF]/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.25em] text-[#A78BFA]">
                PERSONAL PROFILE
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#A78BFA]" />
            </div>

            <div className="my-8 flex aspect-[4/4.5] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#25204B] via-[#171B38] to-[#080B1A]">
              <span className="bg-gradient-to-br from-white to-[#A78BFA] bg-clip-text text-8xl font-bold tracking-tighter text-transparent">
                SG
              </span>
            </div>

            <div className="px-2 pb-3">
              <p className="text-2xl font-bold">
                Suchith Gunarathna
              </p>
              <p className="mt-2 text-sm text-[#A7AEC2]">
                Personal Branding & Life Journey
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Education", "Innovation", "Research"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#6C3BFF]/30 bg-[#6C3BFF]/10 px-3 py-1.5 text-xs text-[#C4B5FD]"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
