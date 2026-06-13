import { EmptyState } from "@/components/EmptyState";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import type { Artist } from "@/data/artists";

type PortfolioGridProps = {
  artist: Artist;
};

export function PortfolioGrid({ artist }: PortfolioGridProps) {
  if (artist.portfolioStatus === "coming-soon") {
    return (
      <section className="flex flex-col gap-5">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">
            Portfolio
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-800">
            Contoh karya
          </h2>
        </div>
        <EmptyState
          title="Portfolio akan segera ditambahkan"
          description={`${artist.name} belum memiliki portfolio publik di katalog ini. Placeholder path gambar sudah disiapkan agar asset bisa langsung masuk ke folder public.`}
        />
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">
          Portfolio
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-800">
          Contoh karya
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {artist.portfolioImages.map((image, index) => (
          <ImageWithFallback
            key={image}
            src={image}
            alt={`${artist.name} portfolio ${index + 1}`}
            fallbackLabel={`${artist.name} ${index + 1}`}
            className="glass-card aspect-[4/5] border-white/70"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ))}
      </div>
    </section>
  );
}
