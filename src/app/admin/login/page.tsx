import { redirect } from "next/navigation";
import Link from "next/link";
import { adminAuthConfigured, isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin/dashboard");

  return (
    <main className="admin-auth-background flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 inline-flex items-center gap-3 text-sm text-white/65 transition hover:text-white">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.05] font-serif text-lg text-site-accent">SG</span>
          Suchith Gunarathna
        </Link>
        <div className="rounded-3xl border border-white/10 bg-[#15151c]/95 p-7 shadow-[0_32px_100px_-35px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-9">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-site-accent">Administrator access</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Sign in</h1>
            <p className="mt-2 text-sm leading-6 text-white/55">Use the administrator credentials configured for this deployment.</p>
          </div>
          <AdminLoginForm previewMode={process.env.NODE_ENV === "development" && !adminAuthConfigured()} />
        </div>
        <p className="mt-6 text-center text-xs text-white/35">Private area · authorized access only</p>
      </div>
    </main>
  );
}
