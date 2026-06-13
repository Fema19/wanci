type MerchSectionProps = {
  compact?: boolean;
};

const services = [
  "Poster print",
  "Pin",
  "Sticker",
  "Gantungan kunci",
  "Custom merch dari artwork artist",
];

export function MerchSection({ compact = false }: MerchSectionProps) {
  return (
    <section className="relative overflow-hidden py-2">
      <div
        aria-hidden="true"
        className="absolute -left-10 top-8 h-28 w-80 rounded-full bg-white/55 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-2 right-8 h-20 w-56 rounded-full bg-amber-100/55 blur-2xl"
      />

      <div className="relative z-10 flex flex-col gap-6">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">
            Cloud service section
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
            Merch dan printing service
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Setelah commission selesai, artwork bisa dilanjutkan menjadi
            poster, pin, sticker, gantungan kunci, atau custom merch lain dari
            owner service.
          </p>
        </div>

        <div
          className={`grid gap-4 ${
            compact ? "md:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-5"
          }`}
        >
          {services.map((service) => (
            <div className="glass-card float-hover p-5" key={service}>
              <div className="mb-5 h-10 w-24 rounded-full bg-white/75 shadow-sm" />
              <h3 className="text-base font-semibold text-slate-800">
                {service}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
