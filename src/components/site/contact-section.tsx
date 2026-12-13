"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Check,
  Code2,
  Copy,
  FileText,
  Globe,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Play,
  Send,
  Sparkles,
  User,
  Users,
  X,
  CircleAlert,
  CircleCheck,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { contact, socialLinks } from "../../lib/site-data";
import {
  submitContactMessage,
  validateContact,
  type ContactErrors,
  type ContactPayload,
} from "../../lib/contact-submit";
import { Reveal } from "./reveal";

/* ------------------------------------------------------------------ */
/*  Shared styling                                                     */
/* ------------------------------------------------------------------ */

const GLASS_BORDER = "border-[rgba(196,181,253,0.18)]";
const CARD = `rounded-2xl border ${GLASS_BORDER} bg-[#14141A]/80 backdrop-blur-xl`;
const ICON_TILE =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white shadow-lg shadow-[#8B5CF6]/30";
const INPUT_BASE = `w-full rounded-xl border ${GLASS_BORDER} bg-[#1C1C24] py-3.5 pl-11 pr-4 text-white placeholder:text-site-subtle outline-none transition duration-300 focus:border-site-primary focus:bg-[#1C1C24] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.35)]`;
const LINK_ACTION =
  "inline-flex items-center gap-1.5 rounded-full border border-[rgba(196,181,253,0.25)] px-3.5 py-1.5 text-sm font-medium text-site-accent transition duration-300 hover:border-site-primary hover:bg-site-primary/15 hover:text-white active:scale-[0.97]";

/* ------------------------------------------------------------------ */
/*  Contact info card                                                  */
/* ------------------------------------------------------------------ */

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`${CARD} group relative flex gap-4 overflow-hidden p-5 transition duration-500 hover:-translate-y-1 hover:border-site-primary/60 hover:shadow-[0_18px_50px_-18px_rgba(139,92,246,0.55)]`}>
      <div className={`${ICON_TILE} transition duration-500 group-hover:scale-110 group-hover:rotate-3`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-site-accent">{title}</p>
        <div className="mt-2 flex flex-col gap-2 text-white">{children}</div>
      </div>
    </div>
  );
}

function EmailCard() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(id);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyFailed(false);
      setCopied(true);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  return (
    <InfoCard icon={Mail} title="Email">
      <p className="break-all text-base font-medium">{contact.email}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copyEmail} className={LINK_ACTION}>
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? "Copied" : "Copy email"}
        </button>
        <a href={`mailto:${contact.email}`} className={LINK_ACTION}>
          <Mail className="h-4 w-4" aria-hidden="true" />
          Write
        </a>
      </div>
      <p aria-live="polite" className="text-xs text-site-subtle">
        {copyFailed ? "Couldn't copy automatically. Please select the address above." : ""}
      </p>
    </InfoCard>
  );
}

function PhoneCard() {
  const whatsappDigits = contact.whatsapp.replace(/\D/g, "");
  return (
    <InfoCard icon={Phone} title="Phone / WhatsApp">
      <p className="text-base font-medium">{contact.phone}</p>
      <div className="flex flex-wrap items-center gap-2">
        <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={LINK_ACTION}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={`https://wa.me/${whatsappDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_ACTION}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </InfoCard>
  );
}

/* ------------------------------------------------------------------ */
/*  Social links                                                       */
/* ------------------------------------------------------------------ */

/* Lucide 1.x has no brand logos, so each platform gets a Lucide icon and its name. */
const SOCIAL_ICONS: Record<string, LucideIcon> = {
  LinkedIn: Briefcase,
  GitHub: Code2,
  Facebook: Users,
  Instagram: Camera,
  YouTube: Play,
  X: X,
};

function SocialLinks() {
  return (
    <div className={`${CARD} p-6`}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-white">Find me online</p>
        {contact.availability && (
          <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(196,181,253,0.25)] bg-site-primary/10 px-3 py-1 text-xs font-medium text-site-accent">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {contact.availability}
          </span>
        )}
      </div>

      <ul className="mt-5 flex flex-wrap gap-3">
        {socialLinks.map((s) => {
          const Icon = SOCIAL_ICONS[s.label] ?? Globe;
          const base =
            "group flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium transition duration-300";

          if (!s.href) {
            return (
              <li key={s.label}>
                <span
                  aria-disabled="true"
                  title={`Add your ${s.label} URL in src/lib/site-data.ts`}
                  className={`${base} cursor-not-allowed border-dashed border-white/15 text-site-subtle`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {s.label}
                </span>
              </li>
            );
          }

          return (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in a new tab)`}
                className={`${base} border-[rgba(196,181,253,0.2)] bg-[#1C1C24] text-white hover:-translate-y-0.5 hover:border-site-primary hover:shadow-[0_0_24px_rgba(139,92,246,0.5)] focus-visible:outline-site-accent active:scale-[0.97]`}
              >
                <Icon className="h-4 w-4 text-site-accent transition duration-500 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true" />
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact form                                                       */
/* ------------------------------------------------------------------ */

const EMPTY: ContactPayload = { name: "", email: "", subject: "", message: "" };

type Status = "idle" | "submitting" | "success" | "not-configured" | "failed";

function Field({
  id,
  label,
  icon: Icon,
  error,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white">
        {label}
      </label>
      <div className="relative">
        <Icon
          className={`pointer-events-none absolute left-4 top-4 h-5 w-5 ${error ? "text-red-400" : "text-site-accent"}`}
          aria-hidden="true"
        />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-red-300">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = (key: keyof ContactPayload) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    const result = await submitContactMessage(values);

    if (result.ok) {
      setStatus("success");
      setValues(EMPTY);
    } else {
      setStatus(result.reason);
    }
  };

  const busy = status === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate className={`${CARD} space-y-6 p-6 md:p-8`}>
      <div>
        <h3 className="text-2xl font-bold text-white">Send a message</h3>
        <p className="mt-2 text-sm text-site-muted">Fields marked with a purple icon are required.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Full name" icon={User} error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={update("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your name"
            className={INPUT_BASE}
          />
        </Field>

        <Field id="contact-email" label="Email address" icon={Mail} error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@example.com"
            className={INPUT_BASE}
          />
        </Field>
      </div>

      <Field id="contact-subject" label="Subject" icon={MessageSquare} error={errors.subject}>
        <input
          id="contact-subject"
          name="subject"
          value={values.subject}
          onChange={update("subject")}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          placeholder="What would you like to discuss?"
          className={INPUT_BASE}
        />
      </Field>

      <Field id="contact-message" label="Message" icon={FileText} error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Tell me a little about your project or idea."
          className={`${INPUT_BASE} resize-y`}
        />
      </Field>

      {status === "success" && (
        <div role="status" className="flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>Thanks, your message has been received. I&apos;ll get back to you soon.</p>
        </div>
      )}

      {(status === "not-configured" || status === "failed") && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            {status === "not-configured"
              ? "Online messaging isn't connected yet, so your message was not sent. Please email me directly at "
              : "Something went wrong and your message was not sent. Please try again or email me at "}
            <a href={`mailto:${contact.email}`} className="font-semibold text-white underline underline-offset-4">
              {contact.email}
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={busy}
        className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-site-primary px-7 py-4 text-base font-semibold text-white shadow-[0_12px_40px_-12px_rgba(139,92,246,0.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-site-primary-hover hover:shadow-[0_16px_50px_-10px_rgba(139,92,246,0.9)] focus-visible:outline-site-accent active:translate-y-0 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0"
      >
        {busy ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-5 w-5 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true" />
            Send message
          </>
        )}
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

const PARTICLES = [
  { top: "12%", left: "8%", delay: "0s" },
  { top: "22%", left: "46%", delay: "1.2s" },
  { top: "38%", left: "92%", delay: "2.4s" },
  { top: "58%", left: "18%", delay: "0.6s" },
  { top: "70%", left: "64%", delay: "3s" },
  { top: "86%", left: "34%", delay: "1.8s" },
  { top: "30%", left: "70%", delay: "4s" },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative isolate scroll-mt-28 overflow-hidden">
      {/* Decorative layer: orbs and particles, behind the content */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob -left-32 top-10 h-[26rem] w-[26rem] bg-site-primary/25" />
        <div className="blob -right-40 bottom-0 h-[30rem] w-[30rem] bg-site-accent/15" style={{ animationDelay: "-8s" }} />
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="animate-float absolute h-1.5 w-1.5 rounded-full bg-site-accent/60 shadow-[0_0_12px_rgba(196,181,253,0.8)]"
            style={{ top: p.top, left: p.left, animationDelay: p.delay }}
          />
        ))}
      </div>

      {/* Top separator */}
      <div aria-hidden="true" className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-site-accent/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-site-accent">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Get in touch
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl">
              Let&apos;s <span className="text-site-accent">Create Something</span>
              <br />
              <span className="font-serif font-normal italic text-site-accent">Meaningful Together.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-site-muted">
              Have a project in mind, an opportunity to discuss, or simply want to connect? I&apos;d love to hear from you.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Reveal>
                <EmailCard />
              </Reveal>
              <Reveal delay={100}>
                <PhoneCard />
              </Reveal>
              <Reveal delay={200}>
                <InfoCard icon={MapPin} title="Location">
                  <p className="text-base font-medium">{contact.location}</p>
                </InfoCard>
              </Reveal>
              <Reveal delay={300}>
                <InfoCard icon={Globe} title="Website / Portfolio">
                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 break-all text-base font-medium text-white underline-offset-4 transition hover:text-site-accent hover:underline"
                  >
                    {contact.website.replace(/^https?:\/\//, "")}
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </InfoCard>
              </Reveal>
            </div>

            <Reveal delay={150}>
              <SocialLinks />
            </Reveal>
          </div>

          <Reveal delay={150}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
