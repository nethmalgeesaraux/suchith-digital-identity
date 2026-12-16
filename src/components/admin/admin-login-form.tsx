"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { KeyRound, LoaderCircle, Mail } from "lucide-react";

export function AdminLoginForm({ previewMode }: { previewMode: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(
    searchParams.get("loggedOut") ? "You have been signed out." : ""
  );
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = (await response.json()) as { error?: string; ok?: boolean };
      if (!response.ok || !result.ok) {
        setError(result.error ?? "Unable to sign in. Please try again.");
        return;
      }
      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to reach the sign-in service. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {error && (
        <p role="status" className="rounded-xl border border-site-accent/20 bg-site-primary/10 px-4 py-3 text-sm text-site-accent-soft">
          {error}
        </p>
      )}
      {previewMode && (
        <p className="rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-sm leading-6 text-amber-100/85">
          Local development preview: credentials are not checked in this mode. This access is disabled in production.
        </p>
      )}
      <div>
        <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-white/80">{previewMode ? "Email address (optional in preview)" : "Email address"}</label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" aria-hidden="true" />
          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="username"
            required={!previewMode}
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black/25 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-site-accent/60 focus:ring-2 focus:ring-site-primary/20"
            placeholder="admin@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-white/80">{previewMode ? "Password (optional in preview)" : "Password"}</label>
        <div className="relative">
          <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" aria-hidden="true" />
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required={!previewMode}
            maxLength={1024}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black/25 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-site-accent/60 focus:ring-2 focus:ring-site-primary/20"
            placeholder="Enter your password"
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={busy}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-site-primary px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-site-primary/20 transition hover:bg-site-primary-hover disabled:cursor-wait disabled:opacity-65"
      >
        {busy && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {busy ? "Opening dashboard…" : previewMode ? "Open dashboard preview" : "Sign in securely"}
      </button>
    </form>
  );
}
