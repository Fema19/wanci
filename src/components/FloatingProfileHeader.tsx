import { ImageWithFallback } from "@/components/ImageWithFallback";
import type { Artist } from "@/data/artists";

type FloatingProfileHeaderProps = {
  artist: Artist;
};

export function FloatingProfileHeader({ artist }: FloatingProfileHeaderProps) {
  return (
    <section className="glass-card relative mt-16 px-5 pb-8 pt-24 text-center sm:px-8 lg:px-12">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
        <ImageWithFallback
          src={artist.profileImage}
          alt={`${artist.name} profile`}
          fallbackLabel={artist.name}
          className="h-36 w-36 rounded-[2rem] border-4 border-white/85 shadow-[0_26px_55px_rgba(80,146,190,0.28)] sm:h-44 sm:w-44"
          sizes="176px"
          priority
        />
      </div>

      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex flex-wrap justify-center gap-2">
          {artist.categories.map((category) => (
            <span
              className="rounded-full border border-white/80 bg-white/55 px-3 py-1 text-xs font-bold text-slate-600"
              key={category}
            >
              {category}
            </span>
          ))}
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-slate-800 sm:text-5xl">
          {artist.name}
        </h1>
        <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-sky-700">
          {artist.role}
        </p>
        <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
          {artist.description}
        </p>

        {artist.orderInfo?.whatsappUrl ? (
          <div className="mt-8 flex justify-center">
            <a
              href={artist.orderInfo.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-rose-300 px-6 text-sm font-bold text-rose-950 shadow-[0_16px_35px_rgba(251,113,133,0.26)] transition hover:-translate-y-1 hover:bg-rose-200"
            >
              Order via WhatsApp
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
