import { ArtistCard } from "@/components/ArtistCard";
import { artists } from "@/data/artists";

export default function ArtistsPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-16 sm:px-8 lg:px-10">
      <section className="relative overflow-hidden py-8">
        <div
          aria-hidden="true"
          className="absolute left-12 top-0 h-24 w-72 rounded-full bg-white/65 blur-2xl"
        />
        <div className="relative z-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">
            Artist catalogue
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-800 sm:text-5xl">
            Katalog artist commission
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Semua artist ditampilkan dengan profile, kategori, status price
            list, dan halaman detail yang siap diisi portfolio manual.
          </p>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {artists.map((artist) => (
          <ArtistCard artist={artist} key={artist.slug} />
        ))}
      </section>
    </div>
  );
}
