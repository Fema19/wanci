import Link from "next/link";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import type { Artist } from "@/data/artists";

type ArtistCardProps = {
  artist: Artist;
};

export function ArtistCard({ artist }: ArtistCardProps) {
  const hasPricing = artist.pricingGroups.length > 0;

  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="glass-card float-hover group flex min-h-72 flex-col gap-5 p-5 text-left sm:flex-row"
    >
      <ImageWithFallback
        src={artist.profileImage}
        alt={`${artist.name} profile`}
        fallbackLabel={artist.name}
        className="h-32 w-full rounded-[1.4rem] border border-white/70 sm:h-auto sm:w-36"
        sizes="(min-width: 768px) 144px, 100vw"
      />

      <div className="flex flex-1 flex-col">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              hasPricing
                ? "bg-sky-100 text-sky-700"
                : "bg-rose-100 text-rose-700"
            }`}
          >
            {hasPricing ? "Price list available" : "Coming soon"}
          </span>
          {artist.merchAvailable ? (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
              Merch ready
            </span>
          ) : null}
        </div>

        <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
          {artist.name}
        </h2>
        <p className="mt-1 text-sm font-semibold text-sky-700">
          {artist.role}
        </p>
        <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
          {artist.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {artist.categories.map((category) => (
            <span
              className="rounded-full border border-white/80 bg-white/55 px-3 py-1 text-xs font-semibold text-slate-600"
              key={category}
            >
              {category}
            </span>
          ))}
        </div>

        <span className="mt-auto pt-6 text-sm font-bold text-sky-700 transition group-hover:text-rose-500">
          Lihat detail
        </span>
      </div>
    </Link>
  );
}
