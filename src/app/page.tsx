import Link from "next/link";
import { ArtistCard } from "@/components/ArtistCard";
import { MerchSection } from "@/components/MerchSection";
import { artists, ownerContact } from "@/data/artists";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-5 py-10 sm:px-8 lg:px-10">
      <section className="relative flex min-h-[calc(100vh-8rem)] items-center overflow-hidden py-16">
        <div
          aria-hidden="true"
          className="absolute right-2 top-16 h-28 w-44 rounded-full bg-white/70 blur-2xl sm:right-16"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-16 left-4 h-24 w-64 rounded-full bg-rose-100/60 blur-2xl"
        />

        <div className="relative z-10 max-w-3xl">
          <p className="mb-4 w-fit rounded-full border border-white/70 bg-white/65 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur">
            Cute commission catalogue
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-slate-800 sm:text-6xl lg:text-7xl">
            Art Cloud Commission
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Katalog ringan untuk menemukan artist, melihat contoh karya,
            mengecek price list, lalu lanjut order commission dan custom
            merch dari artwork yang sudah selesai.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/artists"
              className="inline-flex h-12 items-center justify-center rounded-full bg-sky-500 px-6 text-sm font-bold text-white shadow-[0_16px_35px_rgba(14,165,233,0.28)] transition hover:-translate-y-1 hover:bg-sky-400"
            >
              Lihat artist
            </Link>
            <a
              href={ownerContact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/80 bg-white/70 px-6 text-sm font-bold text-slate-700 shadow-[0_16px_35px_rgba(125,181,222,0.18)] backdrop-blur transition hover:-translate-y-1 hover:bg-rose-50"
            >
              WhatsApp customer service
            </a>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-4">
        {[
          "Pilih artist",
          "Lihat portfolio dan price list",
          "Order via WhatsApp",
          "Print poster, pin, stiker, atau gantungan kunci",
        ].map((step, index) => (
          <article
            key={step}
            className="glass-card float-hover min-h-40 p-5"
          >
            <span className="mb-7 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-700">
              {index + 1}
            </span>
            <h2 className="text-lg font-semibold text-slate-800">{step}</h2>
          </article>
        ))}
      </section>

      <section className="flex flex-col gap-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">
            Featured artists
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
            Pilih gaya gambar yang paling cocok
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {artists.map((artist) => (
            <ArtistCard artist={artist} key={artist.slug} />
          ))}
        </div>
      </section>

      <MerchSection />
    </div>
  );
}
