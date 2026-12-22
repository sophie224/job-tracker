export default function PageMessage({ title, children, tone = 'default' }) {
  return (
    <div
      className={`mx-auto flex max-w-xl animate-rise flex-col items-center gap-4 px-5 py-20 text-center ${
        tone === 'error' ? 'text-danger' : 'text-muted'
      }`}
    >
      {title && <h1 className="headline text-5xl text-ink">{title}</h1>}
      {children}
    </div>
  )
}
