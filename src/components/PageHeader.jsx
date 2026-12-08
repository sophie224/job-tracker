export default function PageHeader({ title, count, description, children }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="flex items-baseline gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
          {count != null && (
            <span className="font-sans text-base font-semibold text-faint tabular-nums">{count}</span>
          )}
        </h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {children}
    </header>
  )
}
