import { Activity, BookOpenText, Image, Layers3, ShieldCheck } from "lucide-react";
import { articles, gallery, journeyChapters, keyAchievements } from "@/lib/site-data";
import { adminAuthConfigured, isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const overview = [
  { label: "Journey categories", value: journeyChapters.length, icon: Layers3 },
  { label: "Gallery entries", value: gallery.length, icon: Image },
  { label: "Achievement entries", value: keyAchievements.length, icon: Activity },
  { label: "Article entries", value: articles.length, icon: BookOpenText },
];

export default async function AdminDashboardPage() {
  const authReady = adminAuthConfigured();
  const authenticated = await isAdminAuthenticated();

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-site-accent">Administration</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Dashboard overview</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">A read-only overview of the current public-site source data and admin access configuration.</p>
        </div>
        <div className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium ${authenticated ? "border-emerald-300/20 bg-emerald-300/[0.06] text-emerald-200" : "border-amber-300/20 bg-amber-300/[0.06] text-amber-200"}`}>
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          {authenticated ? "Session verified" : "Development preview"}
        </div>
      </div>

      <section aria-label="Current site source data" className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overview.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-[#15151c] p-5 shadow-lg shadow-black/10">
            <div className="flex items-center justify-between">
              <p className="text-sm text-white/55">{label}</p>
              <Icon className="h-4 w-4 text-site-accent" aria-hidden="true" />
            </div>
            <p className="mt-5 text-3xl font-semibold">{value}</p>
            <p className="mt-1 text-xs text-white/35">Defined in site source</p>
          </div>
        ))}
      </section>

      <section id="content-status" className="mt-7 rounded-2xl border border-site-accent/15 bg-site-primary/[0.06] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-site-primary/15 text-site-accent">
            <Layers3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-semibold">Content storage is not connected</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/60">
              Public content is currently defined in <code className="rounded bg-black/30 px-1.5 py-0.5 text-site-accent">src/lib/site-data.ts</code>. This project has no database, content API, or media storage configured, so content editing and uploads are unavailable here.
            </p>
            <p className="mt-3 text-sm text-white/45">
              Admin sign-in configuration: <span className={authReady ? "text-emerald-200" : "text-amber-200"}>{authReady ? "ready" : "missing required server environment variables"}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="mt-7 rounded-2xl border border-white/10 bg-[#15151c] p-6 sm:p-8">
        <h2 className="text-lg font-semibold">Available now</h2>
        <ul className="mt-4 grid gap-3 text-sm text-white/60 sm:grid-cols-2">
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />Protected admin routing and session management</li>
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />Read-only counts derived from public site data</li>
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-amber-300" />Content CRUD requires a database/API integration</li>
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-amber-300" />Image upload requires configured file storage</li>
        </ul>
      </section>
    </div>
  );
}
