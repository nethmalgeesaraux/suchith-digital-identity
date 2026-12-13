"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { cvHref, journeyGroups, navigation } from "../../lib/site-data";

export function SiteHeader() {
  const [journeyOpen, setJourneyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const journeyRef = useRef<HTMLDivElement>(null);

  // Glass effect once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const onPointer = (e: MouseEvent) => {
      if (journeyRef.current && !journeyRef.current.contains(e.target as Node)) {
        setJourneyOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setJourneyOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const closeAll = () => {
    setJourneyOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-500 ${
        scrolled || mobileOpen || journeyOpen
          ? "border-site-border bg-site-bg/85 shadow-lg shadow-black/30 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-bold tracking-wide">
          SUCHITH<span className="text-site-accent">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative text-sm text-site-muted transition hover:text-site-text"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-site-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          {/* My Journey dropdown */}
          <div ref={journeyRef} className="relative">
            <button
              type="button"
              onClick={() => setJourneyOpen((v) => !v)}
              aria-expanded={journeyOpen}
              aria-controls="journey-menu"
              aria-haspopup="true"
              className="group relative flex items-center gap-2 text-sm text-site-muted transition hover:text-site-text"
            >
              My Journey
              <svg
                viewBox="0 0 12 12"
                className={`h-3 w-3 transition-transform duration-300 ${journeyOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              >
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-site-accent transition-all duration-300 group-hover:w-full" />
            </button>

            <div
              id="journey-menu"
              className={`absolute right-0 top-full z-50 mt-4 w-[560px] origin-top-right rounded-2xl border border-site-border bg-site-surface p-6 shadow-2xl shadow-black/50 transition duration-300 ${
                journeyOpen
                  ? "visible translate-y-0 scale-100 opacity-100"
                  : "invisible -translate-y-2 scale-95 opacity-0"
              }`}
            >
              <div className="grid grid-cols-2 gap-x-6 gap-y-8">
                {journeyGroups.map((group) => (
                  <div
                    key={group.title}
                    className={
                      group.title === "Personal Life"
                        ? "col-span-2 border-t border-site-border pt-6"
                        : ""
                    }
                  >
                    <h3 className="mb-3 text-sm font-semibold text-site-accent">
                      {group.title}
                    </h3>

                    <div className="grid gap-1">
                      {group.items.map((item) => (
                        <Link
                          key={item.slug}
                          href={item.href}
                          onClick={closeAll}
                          className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-site-muted transition hover:bg-site-primary/10 hover:text-site-text"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-site-primary/0 transition group-hover:bg-site-accent" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={cvHref}
            download
            className="flex items-center gap-2 rounded-full border border-site-text/25 px-4 py-2.5 text-sm font-semibold transition hover:border-site-accent hover:text-site-accent"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
          <Link
            href="/#contact"
            className="btn-shine hidden rounded-full bg-site-primary px-5 py-2.5 text-white text-sm font-semibold transition hover:bg-site-primary-hover active:scale-[0.98] xl:block"
          >
            Let&apos;s Connect
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-lg border border-site-text/25 px-4 py-2 text-sm md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "Close ✕" : "Menu ☰"}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div className="border-t border-site-border bg-site-surface px-6 py-6 md:hidden">
          <div className="grid gap-4">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeAll}
                className="text-sm text-site-muted hover:text-site-text"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-6 border-t border-site-border pt-5">
            <p className="mb-4 text-sm font-semibold text-site-accent">My Journey</p>

            {journeyGroups.map((group) => (
              <div key={group.title} className="mb-5">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-site-accent">
                  {group.title}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {group.items.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      onClick={closeAll}
                      className="text-sm text-site-muted hover:text-site-text"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 grid gap-3">
            <a
              href={cvHref}
              download
              className="flex items-center justify-center gap-2 rounded-full border border-site-text/25 px-5 py-3 text-sm font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <Link
              href="/#contact"
              onClick={closeAll}
              className="block rounded-full bg-site-primary px-5 py-3 text-white active:scale-[0.98] text-center text-sm font-semibold"
            >
              Let&apos;s Connect
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
