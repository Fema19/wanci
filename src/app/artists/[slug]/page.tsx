import Link from "next/link";
import { notFound } from "next/navigation";
import { FloatingProfileHeader } from "@/components/FloatingProfileHeader";
import { MerchSection } from "@/components/MerchSection";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { PricingTable } from "@/components/PricingTable";
import { artists, getArtistBySlug } from "@/data/artists";

type ArtistDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return artists.map((artist) => ({
    slug: artist.slug,
  }));
}

export default async function ArtistDetailPage({
  params,
}: ArtistDetailPageProps) {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);

  if (!artist) {
    notFound();
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-12 sm:px-8 lg:px-10">
      <Link
        href="/artists"
        className="w-fit text-sm font-bold text-sky-700 transition hover:text-rose-500"
      >
        Kembali ke katalog
      </Link>

      <FloatingProfileHeader artist={artist} />
      <PortfolioGrid artist={artist} />
      <PricingTable artist={artist} />

      <section className="flex flex-col gap-5">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">
            Notes
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-800">
            Rules dan order info
          </h2>
        </div>
        {artist.notes.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {artist.notes.map((note) => (
              <div className="glass-card p-5 text-slate-600" key={note}>
                {note}
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-6 text-slate-600">
            Informasi order akan segera dilengkapi.
          </div>
        )}
      </section>

      <MerchSection compact />
    </div>
  );
}
