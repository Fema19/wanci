import { EmptyState } from "@/components/EmptyState";
import type { Artist } from "@/data/artists";

type PricingTableProps = {
  artist: Artist;
};

export function PricingTable({ artist }: PricingTableProps) {
  if (artist.pricingGroups.length === 0) {
    return (
      <section className="flex flex-col gap-5">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">
            Price list
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-800">
            Harga commission
          </h2>
        </div>
        <EmptyState
          title="Price list belum tersedia"
          description={`${artist.name} belum membuka price list publik di katalog ini. Informasi akan ditambahkan ketika artist sudah siap menerima order.`}
        />
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">
            Price list
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
            {artist.storeTitle ?? "Commission store"}
          </h2>
        </div>

        {artist.pricingLegend ? (
          <div className="flex flex-wrap gap-2">
            {artist.pricingLegend.map((legend) => (
              <span
                className="rounded-full border border-white/80 bg-white/65 px-3 py-2 text-xs font-bold text-slate-600 shadow-sm backdrop-blur"
                key={legend.code}
              >
                {legend.code}: {legend.label}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="grid gap-5">
        {artist.pricingGroups.map((group) => (
          <article className="glass-card overflow-hidden p-5" key={group.title}>
            <h3 className="mb-4 text-2xl font-semibold text-slate-800">
              {group.title}
            </h3>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/80 text-xs uppercase tracking-[0.16em] text-sky-700">
                    <th className="py-3 pr-4 font-bold">Service</th>
                    <th className="px-4 py-3 font-bold">Simple</th>
                    <th className="px-4 py-3 font-bold">Medium</th>
                    <th className="px-4 py-3 font-bold">Hard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/70">
                  {group.items.map((item) => (
                    <tr key={item.service}>
                      <td className="py-4 pr-4 font-semibold text-slate-700">
                        {item.service}
                      </td>
                      <td className="px-4 py-4 text-slate-600">
                        {item.simple}
                      </td>
                      <td className="px-4 py-4 text-slate-600">
                        {item.medium}
                      </td>
                      <td className="px-4 py-4 text-slate-600">{item.hard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-white/70 md:hidden">
              {group.items.map((item) => (
                <div className="py-4" key={item.service}>
                  <h4 className="font-semibold text-slate-800">
                    {item.service}
                  </h4>
                  <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
                    <div className="rounded-xl bg-white/55 p-3">
                      <dt className="font-bold text-sky-700">S</dt>
                      <dd className="mt-1 text-slate-600">{item.simple}</dd>
                    </div>
                    <div className="rounded-xl bg-white/55 p-3">
                      <dt className="font-bold text-sky-700">M</dt>
                      <dd className="mt-1 text-slate-600">{item.medium}</dd>
                    </div>
                    <div className="rounded-xl bg-white/55 p-3">
                      <dt className="font-bold text-sky-700">H</dt>
                      <dd className="mt-1 text-slate-600">{item.hard}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {artist.orderInfo?.process ? (
        <div className="grid gap-3 md:grid-cols-3">
          {artist.orderInfo.process.map((item) => (
            <div className="glass-card p-5 text-sm font-semibold text-slate-600" key={item}>
              {item}
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
