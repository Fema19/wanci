type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="glass-card relative overflow-hidden p-8 text-center">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-4 h-14 w-36 -translate-x-1/2 rounded-full bg-white/80 blur-xl"
      />
      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center gap-3">
        <div className="h-12 w-28 rounded-full bg-white/75 shadow-[0_16px_35px_rgba(125,181,222,0.16)]" />
        <h3 className="text-xl font-semibold text-slate-800">{title}</h3>
        <p className="text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </div>
  );
}
