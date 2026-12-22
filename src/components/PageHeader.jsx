export default function PageHeader({ title, description, children }) {
  return (
    <header className="flex animate-rise flex-wrap items-center justify-between gap-5">
      <div className="min-w-0">
        <h1 className="headline text-[clamp(2.6rem,5.6vw,4.75rem)] break-words">{title}</h1>
        {description && <p className="mt-2 text-lg text-band-muted">{description}</p>}
      </div>
      {children}
    </header>
  )
}
