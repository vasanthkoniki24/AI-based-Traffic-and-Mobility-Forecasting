export default function PageHeader({
  title,
  subtitle,
  actions,
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-cyan-500/10 pb-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="font-syne text-3xl font-extrabold tracking-wide text-white">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-1 text-sm text-slate-400">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
}