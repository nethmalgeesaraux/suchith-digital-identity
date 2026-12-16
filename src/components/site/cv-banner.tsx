import { Download } from "lucide-react";
import { cvHref } from "../../lib/site-data";
import { Reveal } from "./reveal";

/** CV banner: purple panel with a short intro and a Download CV button. */
export function CvBanner() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <Reveal>
        <div className="premium-card relative overflow-hidden rounded-3xl text-white bg-gradient-to-br from-site-surface via-site-surface-2 to-site-primary/50 p-8 shadow-2xl shadow-black/20 md:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                Curriculum Vitae / 2026
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                A compact version of the journey.
              </h2>
              <p className="mt-4 text-white/85">
                Education, experience, selected projects, skills, research, and everything in between.
              </p>
            </div>

            <a
              href={cvHref}
              download
              className="group flex shrink-0 items-center gap-3 rounded-2xl bg-site-primary px-6 py-4 font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-site-primary-hover hover:shadow-2xl focus-visible:outline-none active:scale-[0.98]"
            >
              <Download className="h-5 w-5 text-white transition group-hover:translate-y-0.5" aria-hidden="true" />
              Download CV
              <span className="text-xs font-normal text-site-subtle">PDF</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
