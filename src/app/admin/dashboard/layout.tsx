import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, LayoutDashboard, LogOut, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { isAdminAuthenticated, isAdminDashboardAllowed } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  if (!(await isAdminDashboardAllowed())) redirect("/admin/login");
  const authenticated = await isAdminAuthenticated();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-white/10 bg-[#111116] p-5 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:p-6">
        <Link href="/admin/dashboard" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-site-accent/20 bg-site-primary/15 font-serif text-lg text-site-accent">SG</span>
          <span>
            <span className="block text-sm font-semibold">Suchith Gunarathna</span>
            <span className="mt-0.5 block text-xs text-white/40">Admin workspace</span>
          </span>
        </Link>

        <nav aria-label="Admin navigation" className="mt-9 flex gap-2 overflow-x-auto lg:flex-col">
          <Link href="/admin/dashboard" className="flex shrink-0 items-center gap-3 rounded-xl border border-site-accent/20 bg-site-primary/10 px-3.5 py-3 text-sm font-medium text-white">
            <LayoutDashboard className="h-4 w-4 text-site-accent" aria-hidden="true" />
            Overview
          </Link>
          <Link href="/" className="flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-3 text-sm text-white/60 transition hover:bg-white/[0.05] hover:text-white">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            View public website
          </Link>
        </nav>

        <div className={`mt-8 hidden rounded-xl border p-4 lg:block ${authenticated ? "border-emerald-300/15 bg-emerald-300/[0.05]" : "border-amber-300/15 bg-amber-300/[0.05]"}`}>
          <div className={`flex items-center gap-2 text-sm font-medium ${authenticated ? "text-emerald-200" : "text-amber-200"}`}>
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {authenticated ? "Authenticated" : "Development preview"}
          </div>
          <p className="mt-2 text-xs leading-5 text-white/45">
            {authenticated
              ? "This page is protected by a signed, HTTP-only server session."
              : "Local preview only. Configure admin credentials before deploying."}
          </p>
        </div>

        <form action="/api/admin/logout" method="post" className="mt-4 lg:absolute lg:bottom-6 lg:left-6 lg:right-6">
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/65 transition hover:border-red-300/30 hover:bg-red-300/[0.06] hover:text-white lg:justify-start">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </button>
        </form>
      </aside>
      <main className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}
