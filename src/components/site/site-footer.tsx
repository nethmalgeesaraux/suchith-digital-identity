import Link from "next/link";
import { navigation } from "../../lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-site-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-site-muted md:flex-row">
        <p>© {new Date().getFullYear()} Suchith Gunarathna. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-6">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href} className="transition hover:text-site-text">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
