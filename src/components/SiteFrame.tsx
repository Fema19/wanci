import Link from "next/link";
import { ownerContact } from "@/data/artists";

type SiteFrameProps = {
  children: React.ReactNode;
};

export function SiteFrame({ children }: SiteFrameProps) {
  return (
    <div className="sky-page relative isolate flex min-h-screen flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="cloud-drift pointer-events-none absolute -left-24 top-20 h-28 w-80 rounded-full bg-white/55 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="cloud-drift pointer-events-none absolute right-0 top-40 h-32 w-96 rounded-full bg-white/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-32 left-1/3 h-24 w-72 rounded-full bg-rose-100/45 blur-2xl"
      />

      <header className="sticky top-0 z-30 border-b border-white/60 bg-white/55 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="text-sm font-black uppercase tracking-[0.22em] text-sky-700"
          >
            Art Cloud
          </Link>
          <nav className="flex items-center gap-2 text-sm font-bold text-slate-600">
            <Link
              href="/artists"
              className="rounded-full px-3 py-2 transition hover:bg-white/70 hover:text-sky-700"
            >
              Artists
            </Link>
            <a
              href={ownerContact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/75 px-3 py-2 text-sky-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-50"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 flex-1">{children}</main>

      <footer className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-8 pt-12 text-sm text-slate-500 sm:px-8 lg:px-10">
        <div className="border-t border-white/70 pt-6">
          Art Cloud Commission. Katalog artist, price list, dan merch service.
        </div>
      </footer>
    </div>
  );
}
